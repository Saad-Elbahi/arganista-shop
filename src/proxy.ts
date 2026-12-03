import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { defaultLocale, hasLocale, locales } from "@/i18n/config";
import { site } from "@/config/site";

function pickLocale(req: NextRequest) {
  const saved = req.cookies.get("lang")?.value;
  if (saved && hasLocale(saved)) return saved;
  const accept = req.headers.get("accept-language") ?? "";
  for (const part of accept.split(",")) {
    const code = part.split(";")[0].trim().slice(0, 2).toLowerCase();
    if (hasLocale(code)) return code;
  }
  return defaultLocale;
}

/** Admin area: refresh the Supabase session cookie and send signed-out visitors to the login page.
 *  Real authorization happens in src/lib/admin/auth.ts and in Postgres RLS. */
async function adminGate(req: NextRequest) {
  let res = NextResponse.next({ request: req });
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return res; // setup screen is shown by the admin layout

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll: () => req.cookies.getAll(),
      setAll(toSet, headers) {
        toSet.forEach(({ name, value }) => req.cookies.set(name, value));
        res = NextResponse.next({ request: req });
        toSet.forEach(({ name, value, options }) => res.cookies.set(name, value, options));
        Object.entries(headers ?? {}).forEach(([k, v]) => res.headers.set(k, v));
      },
    },
  });
  const { data } = await supabase.auth.getClaims();
  const signedIn = Boolean(data?.claims);
  const p = req.nextUrl.pathname;
  const isPublic = p.startsWith("/admin/login") || p.startsWith("/admin/join") || p.startsWith("/admin/forgot") || p.startsWith("/admin/auth");
  if (!signedIn && !isPublic) {
    const login = req.nextUrl.clone();
    login.pathname = "/admin/login";
    login.search = "";
    return NextResponse.redirect(login);
  }
  return res;
}

/** Signed in to /admin (Supabase session cookie present): the team previews the real shop. */
const isTeam = (req: NextRequest) => req.cookies.getAll().some((c) => c.name.startsWith("sb-") && c.name.includes("-auth-token"));

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (pathname === "/admin" || pathname.startsWith("/admin/")) return adminGate(req);
  if (pathname.startsWith("/maintenance")) return;

  const lang = locales.find((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`));
  if (site.maintenance && !isTeam(req)) {
    // "Coming soon" for visitors; 503 + Retry-After tells Google it is temporary (pages stay indexed)
    const url = req.nextUrl.clone();
    url.pathname = `/maintenance/${lang ?? pickLocale(req)}`;
    url.search = "";
    return NextResponse.rewrite(url, { status: 503, headers: { "Retry-After": "86400", "Cache-Control": "no-store" } });
  }
  if (lang) return;
  req.nextUrl.pathname = `/${pickLocale(req)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(req.nextUrl);
}

export const config = {
  matcher: ["/((?!_next|api|images|favicon.ico|.*\\..*).*)"],
};
