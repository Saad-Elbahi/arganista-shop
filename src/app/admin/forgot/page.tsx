"use client";

import Link from "next/link";
import { useActionState } from "react";
import { Logo } from "@/components/Logo";
import { requestReset } from "./actions";

export default function ForgotPage() {
  const [state, action, pending] = useActionState(requestReset, undefined);
  return (
    <div className="flex min-h-screen items-center justify-center px-6 py-16">
      <div className="w-full max-w-sm">
        <Logo className="h-16" />
        <h1 className="mt-8 font-serif text-3xl">Mot de passe oublié</h1>
        <p className="mt-1 text-sm text-taupe">Saisissez votre e-mail : vous recevrez un lien pour choisir un nouveau mot de passe.</p>
        {state?.ok ? (
          <p className="mt-6 rounded-lg border border-leaf/20 bg-leaf-soft px-4 py-3 text-sm text-leaf">{state.ok}</p>
        ) : (
          <form action={action}>
            {state?.error && <p className="mt-6 rounded-lg border border-rose/30 bg-blush px-4 py-3 text-sm text-rose">{state.error}</p>}
            <label className="mt-6 block">
              <span className="mb-1.5 block text-xs font-medium text-taupe">E-mail</span>
              <input name="email" type="email" autoComplete="email" required className="admin-input" />
            </label>
            <button disabled={pending} className="admin-btn-primary mt-6 w-full justify-center py-3">{pending ? "Envoi…" : "Recevoir le lien"}</button>
          </form>
        )}
        <p className="mt-6 text-center text-sm text-taupe">
          <Link href="/admin/login" className="text-leaf underline-offset-4 hover:underline">Retour à la connexion</Link>
        </p>
      </div>
    </div>
  );
}
