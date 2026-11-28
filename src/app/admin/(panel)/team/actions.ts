"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { requireOwner } from "@/lib/admin/auth";
import { createAdminClient } from "@/lib/supabase/server";
import type { FormState } from "../../actions";

export type InviteState = (FormState & { link?: string; name?: string }) | undefined;

async function origin() {
  const h = await headers();
  return h.get("origin") ?? `https://${h.get("host")}`;
}

export async function joinLink(email: string) {
  return `${await origin()}/admin/join?email=${encodeURIComponent(email)}`;
}

/** Invite a team member by e-mail (or add them directly when their account already exists). */
export async function addMember(_: InviteState, form: FormData): Promise<InviteState> {
  const { supabase } = await requireOwner();
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  const name = String(form.get("name") ?? "").trim() || null;
  const role = form.get("role") === "editor" ? "editor" : "owner";
  const password = String(form.get("password") ?? "");
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return { error: "Adresse e-mail invalide." };

  // Optional: with SUPABASE_SECRET_KEY the owner can create the account directly with a temporary password.
  const admin = createAdminClient();
  if (admin && password) {
    if (password.length < 8) return { error: "Le mot de passe provisoire doit contenir au moins 8 caractères." };
    const { error } = await admin.auth.admin.createUser({ email, password, email_confirm: true, user_metadata: { full_name: name } });
    if (error && !/already|registered|exists/i.test(error.message)) return { error: `Création du compte impossible : ${error.message}` };
  }

  const { data, error } = await supabase.rpc("invite_staff", { p_email: email, p_role: role, p_name: name });
  if (error) return { error: error.message.includes("invalid_email") ? "Adresse e-mail invalide." : error.message };
  revalidatePath("/admin/team");
  if (data === "added") return { ok: `${name ?? email} a déjà un compte : l’accès est actif immédiatement.` };
  return { ok: `Invitation créée pour ${name ?? email}.`, link: await joinLink(email), name: name ?? email };
}

export async function cancelInvite(email: string) {
  const { supabase } = await requireOwner();
  await supabase.from("staff_invites").delete().eq("email", email);
  revalidatePath("/admin/team");
}

export async function setRole(userId: string, role: "owner" | "editor") {
  const { supabase, staff } = await requireOwner();
  if (userId === staff.userId && role !== "owner") return; // never lock yourself out
  await supabase.from("staff").update({ role }).eq("user_id", userId);
  revalidatePath("/admin/team");
}

export async function removeMember(userId: string) {
  const { supabase, staff } = await requireOwner();
  if (userId === staff.userId) return;
  await supabase.from("staff").delete().eq("user_id", userId);
  revalidatePath("/admin/team");
}
