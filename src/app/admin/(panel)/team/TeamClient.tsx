"use client";

import { useActionState, useState, useTransition } from "react";
import { Pill } from "@/components/admin/ui";
import { IconTrash } from "@/components/admin/AdminIcons";
import { addMember, cancelInvite, removeMember, setRole } from "./actions";

export const ROLE_LABEL = { owner: "Accès complet", editor: "Produits et commandes" } as const;

function whatsappText(name: string, link: string) {
  return `Bonjour ${name}, vous êtes invité(e) à gérer la boutique Arganista. Créez votre compte ici : ${link}`;
}

/** Link to send to the invited person: copy or share on WhatsApp. */
function ShareLink({ link, name }: { link: string; name: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="mt-3 space-y-2">
      <input readOnly value={link} onFocus={(e) => e.target.select()} className="admin-input bg-white text-xs" aria-label="Lien d’invitation" />
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => navigator.clipboard.writeText(link).then(() => setCopied(true))}
          className="admin-btn flex-1 justify-center"
        >
          {copied ? "Lien copié ✓" : "Copier le lien"}
        </button>
        <a
          href={`https://wa.me/?text=${encodeURIComponent(whatsappText(name, link))}`}
          target="_blank"
          rel="noreferrer"
          className="admin-btn flex-1 justify-center border-[#25D366]/40 text-[#128C7E]"
        >
          WhatsApp
        </a>
      </div>
    </div>
  );
}

export function AddMemberForm({ canCreate }: { canCreate: boolean }) {
  const [state, action, pending] = useActionState(addMember, undefined);
  return (
    <form action={action} className="space-y-4">
      {state?.error && <p className="rounded-lg border border-rose/30 bg-blush px-3 py-2 text-sm text-rose">{state.error}</p>}
      {state?.ok && (
        <div className="rounded-lg border border-leaf/20 bg-leaf-soft px-3 py-3 text-sm text-leaf">
          <p className="font-medium">{state.ok}</p>
          {state.link && (
            <>
              <p className="mt-1 text-xs text-ink/70">Envoyez-lui ce lien : elle/il choisira son mot de passe et aura accès à l’administration.</p>
              <ShareLink link={state.link} name={state.name ?? ""} />
            </>
          )}
        </div>
      )}
      <label className="block">
        <span className="admin-label">Nom</span>
        <input name="name" className="admin-input" placeholder="ex. Fatima" />
      </label>
      <label className="block">
        <span className="admin-label">E-mail *</span>
        <input name="email" type="email" required className="admin-input" placeholder="prenom@exemple.com" />
      </label>
      <label className="block">
        <span className="admin-label">Accès</span>
        <select name="role" defaultValue="owner" className="admin-input">
          <option value="owner">Accès complet — tout gérer (produits, commandes, équipe, paramètres)</option>
          <option value="editor">Produits et commandes uniquement</option>
        </select>
      </label>
      {canCreate && (
        <label className="block">
          <span className="admin-label">Mot de passe provisoire (facultatif)</span>
          <input name="password" type="text" minLength={8} autoComplete="off" className="admin-input" placeholder="8 caractères minimum" />
          <span className="mt-1 block text-xs text-taupe">Laissez vide pour envoyer un lien d’invitation à la place.</span>
        </label>
      )}
      <button disabled={pending} className="admin-btn-primary w-full justify-center">{pending ? "Envoi…" : "Inviter dans l’équipe"}</button>
    </form>
  );
}

export function MemberRow({ userId, email, name, role, self }: { userId: string; email: string; name: string | null; role: "owner" | "editor"; self: boolean }) {
  const [pending, start] = useTransition();
  return (
    <li className={`flex flex-wrap items-center gap-3 px-5 py-4 ${pending ? "opacity-60" : ""}`}>
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-copper-soft font-semibold text-copper">{(name || email).slice(0, 1).toUpperCase()}</span>
      <div className="min-w-0 flex-1 basis-[calc(100%-52px)] sm:basis-auto">
        <p className="truncate font-medium">
          {name || email.split("@")[0]} {self && <Pill>Vous</Pill>}
        </p>
        <p className="truncate text-xs text-taupe">{email}</p>
      </div>
      <select
        value={role}
        disabled={self || pending}
        onChange={(e) => start(() => setRole(userId, e.target.value as "owner" | "editor"))}
        className="admin-input min-w-0 flex-1 py-1.5 sm:w-auto sm:flex-none"
        aria-label="Accès"
      >
        <option value="owner">{ROLE_LABEL.owner}</option>
        <option value="editor">{ROLE_LABEL.editor}</option>
      </select>
      {!self && (
        <button
          disabled={pending}
          onClick={() => confirm(`Retirer ${name || email} de l’équipe ? Son compte ne pourra plus accéder à l’administration.`) && start(() => removeMember(userId))}
          className="rounded-md p-2 text-taupe hover:bg-blush hover:text-rose"
          aria-label="Retirer"
        >
          <IconTrash width={16} height={16} />
        </button>
      )}
    </li>
  );
}

export function InviteRow({ email, name, role, link }: { email: string; name: string | null; role: "owner" | "editor"; link: string }) {
  const [pending, start] = useTransition();
  const [open, setOpen] = useState(false);
  return (
    <li className={`px-5 py-4 ${pending ? "opacity-60" : ""}`}>
      <div className="flex flex-wrap items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-dashed border-copper/50 font-semibold text-copper">{(name || email).slice(0, 1).toUpperCase()}</span>
        <div className="min-w-0 flex-1">
          <p className="truncate font-medium">
            {name || email.split("@")[0]} <Pill>Invitation en attente</Pill>
          </p>
          <p className="truncate text-xs text-taupe">
            {email} · {ROLE_LABEL[role]}
          </p>
        </div>
        <button onClick={() => setOpen((o) => !o)} className="admin-btn py-1.5">{open ? "Masquer" : "Renvoyer le lien"}</button>
        <button
          disabled={pending}
          onClick={() => confirm(`Annuler l’invitation de ${name || email} ?`) && start(() => cancelInvite(email))}
          className="rounded-md p-2 text-taupe hover:bg-blush hover:text-rose"
          aria-label="Annuler l’invitation"
        >
          <IconTrash width={16} height={16} />
        </button>
      </div>
      {open && <ShareLink link={link} name={name || email} />}
    </li>
  );
}
