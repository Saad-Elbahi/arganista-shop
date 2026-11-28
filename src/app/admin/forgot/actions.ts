"use server";

import { headers } from "next/headers";
import { createEmailLinkClient } from "@/lib/supabase/server";
import type { FormState } from "../actions";

/** Sends a password-reset e-mail; the link signs the person in and opens the password form in /admin/settings. */
export async function requestReset(_: FormState, form: FormData): Promise<FormState> {
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return { error: "Adresse e-mail invalide." };
  const h = await headers();
  const origin = h.get("origin") ?? `https://${h.get("host")}`;
  const { error } = await createEmailLinkClient().auth.resetPasswordForEmail(email, { redirectTo: `${origin}/admin/auth/finish` });
  if (error && /rate|seconds|many/i.test(error.message)) return { error: "Trop de demandes : patientez quelques minutes avant de réessayer." };
  // Same answer whether or not the address exists (no account enumeration).
  return { ok: `Si un compte existe pour ${email}, un e-mail vient d’être envoyé. Ouvrez le lien (depuis n’importe quel appareil) pour choisir un nouveau mot de passe.` };
}
