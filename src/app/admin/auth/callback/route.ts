import { NextResponse, type NextRequest } from "next/server";
import type { EmailOtpType } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";

/** Target of the confirmation e-mail: opens the session, then the admin claims the invitation. */
export async function GET(req: NextRequest) {
  const url = req.nextUrl;
  const code = url.searchParams.get("code");
  const tokenHash = url.searchParams.get("token_hash");
  const type = url.searchParams.get("type") as EmailOtpType | null;
  const supabase = await createClient();

  const { error } = code
    ? await supabase.auth.exchangeCodeForSession(code)
    : tokenHash && type
      ? await supabase.auth.verifyOtp({ token_hash: tokenHash, type })
      : { error: new Error("missing code") };

  // optional ?next= (admin pages only), e.g. the password form after a reset link
  const next = url.searchParams.get("next");
  const target = !error && next?.startsWith("/admin/") && !next.startsWith("//") ? next : error ? "/admin/login?e=link" : "/admin";
  return NextResponse.redirect(new URL(target, url.origin));
}
