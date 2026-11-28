"use client";

import Link from "next/link";
import { useActionState } from "react";
import { useSearchParams } from "next/navigation";
import { Logo } from "@/components/Logo";
import { signIn } from "../actions";

export function LoginForm() {
  const [state, action, pending] = useActionState(signIn, undefined);
  const params = useSearchParams();
  const noAccess = params.get("e") === "access";
  const badLink = params.get("e") === "link";

  return (
    <form action={action} className="w-full max-w-sm">
      <Logo className="h-16" />
      <h1 className="mt-8 font-serif text-3xl">Connexion</h1>
      <p className="mt-1 text-sm text-taupe">Accès réservé à l’équipe Arganista.</p>

      {noAccess && !state?.error && (
        <p className="mt-6 rounded-lg border border-copper/30 bg-copper-soft px-4 py-3 text-sm">
          Ce compte n’a pas encore accès à l’administration. Demandez au propriétaire de vous ajouter à l’équipe.
        </p>
      )}
      {badLink && !state?.error && (
        <p className="mt-6 rounded-lg border border-copper/30 bg-copper-soft px-4 py-3 text-sm">
          Ce lien de confirmation a expiré ou a déjà été utilisé. Connectez-vous avec votre e-mail et votre mot de passe.
        </p>
      )}
      {state?.error && (
        <div className="mt-6 rounded-lg border border-rose/30 bg-blush px-4 py-3 text-sm text-rose">
          <p>{state.error}</p>
          <Link href="/admin/forgot" className="mt-1 inline-block font-medium text-leaf underline underline-offset-4">
            Mot de passe oublié ? Recevoir un lien pour le changer
          </Link>
        </div>
      )}

      <label className="mt-6 block">
        <span className="mb-1.5 block text-xs font-medium text-taupe">E-mail</span>
        <input name="email" type="email" autoComplete="email" required className="admin-input" />
      </label>
      <label className="mt-4 block">
        <span className="mb-1.5 block text-xs font-medium text-taupe">Mot de passe</span>
        <input name="password" type="password" autoComplete="current-password" required className="admin-input" />
      </label>
      <button disabled={pending} className="admin-btn-primary mt-6 w-full justify-center py-3">
        {pending ? "Connexion…" : "Se connecter"}
      </button>
      <Link
        href="/admin/forgot"
        className="mt-3 flex w-full items-center justify-center rounded-lg border border-line bg-white py-3 text-sm font-medium text-ink transition hover:border-leaf hover:text-leaf"
      >
        Mot de passe oublié ?
      </Link>
      <p className="mt-6 text-center text-sm text-taupe">
        Invité(e) dans l’équipe ? <Link href="/admin/join" className="text-leaf underline-offset-4 hover:underline">Créer mon compte</Link>
      </p>
    </form>
  );
}
