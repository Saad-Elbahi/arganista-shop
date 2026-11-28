"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { FormState } from "../actions";

/** Invited team member creates their account (their e-mail must have a pending invitation). */
export async function joinTeam(_: FormState, form: FormData): Promise<FormState> {
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  const name = String(form.get("name") ?? "").trim();
  const password = String(form.get("password") ?? "");
  if (!email || password.length < 8) return { error: "Indiquez votre e-mail et un mot de passe d’au moins 8 caractères." };
  if (password !== String(form.get("confirm") ?? "")) return { error: "Les deux mots de passe ne sont pas identiques." };

  const supabase = await createClient();
  const { data: invited } = await supabase.rpc("is_invited", { p_email: email });
  if (!invited) return { error: "Aucune invitation pour cet e-mail. Demandez au propriétaire de vous inviter depuis Administration → Équipe." };

  const h = await headers();
  const origin = h.get("origin") ?? `https://${h.get("host")}`;
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { emailRedirectTo: `${origin}/admin/auth/callback`, data: { full_name: name || null } },
  });
  if (error) {
    if (/already|registered|exists/i.test(error.message))
      return { error: "Un compte existe déjà avec cet e-mail : connectez-vous simplement, l’accès sera activé automatiquement." };
    return { error: `Création du compte impossible : ${error.message}` };
  }
  if (data.session) redirect("/admin"); // e-mail confirmation disabled: signed in right away
  return { ok: `Compte créé ! Ouvrez l’e-mail envoyé à ${email} et cliquez sur le lien de confirmation pour accéder à l’administration.` };
}
