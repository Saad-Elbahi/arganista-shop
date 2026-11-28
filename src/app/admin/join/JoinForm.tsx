"use client";

import Link from "next/link";
import { useActionState } from "react";
import { useSearchParams } from "next/navigation";
import { Logo } from "@/components/Logo";
import { joinTeam } from "./actions";

export function JoinForm() {
  const [state, action, pending] = useActionState(joinTeam, undefined);
  const email = useSearchParams().get("email") ?? "";

  return (
    <div className="w-full max-w-sm">
      <Logo className="h-16" />
      <h1 className="mt-8 font-serif text-3xl">Rejoindre l’équipe</h1>
      <p className="mt-1 text-sm text-taupe">Vous avez été invité(e) à gérer la boutique Arganista. Choisissez votre mot de passe.</p>

      {state?.ok ? (
        <p className="mt-6 rounded-lg border border-leaf/20 bg-leaf-soft px-4 py-3 text-sm text-leaf">{state.ok}</p>
      ) : (
        <form action={action}>
          {state?.error && <p className="mt-6 rounded-lg border border-rose/30 bg-blush px-4 py-3 text-sm text-rose">{state.error}</p>}
          <label className="mt-6 block">
            <span className="mb-1.5 block text-xs font-medium text-taupe">Votre nom</span>
            <input name="name" autoComplete="name" className="admin-input" />
          </label>
          <label className="mt-4 block">
            <span className="mb-1.5 block text-xs font-medium text-taupe">E-mail (celui de l’invitation)</span>
            <input name="email" type="email" defaultValue={email} autoComplete="email" required className="admin-input" />
          </label>
          <label className="mt-4 block">
            <span className="mb-1.5 block text-xs font-medium text-taupe">Mot de passe</span>
            <input name="password" type="password" minLength={8} autoComplete="new-password" required className="admin-input" />
          </label>
          <label className="mt-4 block">
            <span className="mb-1.5 block text-xs font-medium text-taupe">Confirmer le mot de passe</span>
            <input name="confirm" type="password" minLength={8} autoComplete="new-password" required className="admin-input" />
          </label>
          <button disabled={pending} className="admin-btn-primary mt-6 w-full justify-center py-3">
            {pending ? "Création…" : "Créer mon compte"}
          </button>
        </form>
      )}
      <p className="mt-6 text-center text-sm text-taupe">
        Déjà un compte ? <Link href="/admin/login" className="text-leaf underline-offset-4 hover:underline">Se connecter</Link>
      </p>
    </div>
  );
}
