"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createBrowserSupabase } from "@/lib/supabase/browser";

/**
 * Landing page of the e-mail links (password reset, account confirmation).
 * The link carries the session in the URL fragment (#access_token=…), so it works
 * from any device or e-mail app; we store the session as cookies and move on.
 */
export default function AuthFinish() {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const hash = new URLSearchParams(window.location.hash.slice(1));
    const access_token = hash.get("access_token");
    const refresh_token = hash.get("refresh_token");
    const type = hash.get("type");
    const next = new URLSearchParams(window.location.search).get("next");
    const target = type === "recovery" ? "/admin/settings?reset=1" : next?.startsWith("/admin/") ? next : "/admin";

    const session = access_token && refresh_token
      ? createBrowserSupabase().auth.setSession({ access_token, refresh_token })
      : Promise.resolve({ error: new Error("missing token") });
    session.then(({ error }) => (error ? setFailed(true) : window.location.replace(target)));
  }, []);

  return (
    <div className="flex min-h-screen items-center justify-center px-6 text-center">
      {failed ? (
        <div className="max-w-sm">
          <p className="font-serif text-2xl">Lien expiré ou déjà utilisé</p>
          <p className="mt-2 text-sm text-taupe">Demandez un nouveau lien : il n’est valable qu’une fois et pendant une heure.</p>
          <Link href="/admin/forgot" className="admin-btn-primary mt-6 inline-flex justify-center px-6 py-3">Recevoir un nouveau lien</Link>
        </div>
      ) : (
        <p className="text-sm text-taupe">Connexion en cours…</p>
      )}
    </div>
  );
}
