import type { Metadata } from "next";
import { requireOwner } from "@/lib/admin/auth";
import { canCreateAccounts } from "@/lib/supabase/server";
import { PageHeader } from "@/components/admin/ui";
import { AddMemberForm, InviteRow, MemberRow } from "./TeamClient";
import { joinLink } from "./actions";

export const metadata: Metadata = { title: "Équipe" };
export const instant = false;

export default async function TeamPage() {
  const { supabase, staff } = await requireOwner();
  const [{ data }, { data: invites, error: invitesError }] = await Promise.all([
    supabase.from("staff").select("user_id, email, full_name, role").order("created_at"),
    supabase.from("staff_invites").select("email, full_name, role").order("created_at"),
  ]);
  const pending = await Promise.all((invites ?? []).map(async (i) => ({ ...i, link: await joinLink(i.email) })));

  return (
    <>
      <PageHeader title="Équipe" subtitle="Les personnes qui peuvent gérer la boutique." />
      {invitesError && (
        <p className="mb-6 rounded-lg border border-copper/30 bg-copper-soft px-4 py-3 text-sm">
          Les invitations ne sont pas encore activées : exécutez <code className="break-all">supabase/migrations/0003_staff_invites.sql</code> dans Supabase → SQL Editor.
        </p>
      )}
      <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
        <section className="admin-card h-fit">
          <ul className="divide-y divide-line/70">
            {(data ?? []).map((m) => (
              <MemberRow key={m.user_id} userId={m.user_id} email={m.email} name={m.full_name} role={m.role} self={m.user_id === staff.userId} />
            ))}
            {pending.map((i) => (
              <InviteRow key={i.email} email={i.email} name={i.full_name} role={i.role} link={i.link} />
            ))}
          </ul>
          <div className="m-3 rounded-2xl bg-[#f6f5f2] px-5 py-4 text-xs leading-relaxed text-taupe">
            <p><strong className="text-ink">Accès complet</strong> : tout gérer — produits, commandes, équipe, paramètres de la boutique.</p>
            <p className="mt-1"><strong className="text-ink">Produits et commandes</strong> : ajoute et modifie les produits, traite les commandes.</p>
          </div>
        </section>
        <section className="admin-card h-fit p-6">
          <h2 className="font-semibold">Inviter un membre</h2>
          <p className="mb-4 mt-1 text-sm text-taupe">Vous obtenez un lien à lui envoyer (WhatsApp ou e-mail). Elle/il crée son mot de passe et accède directement à l’administration.</p>
          <AddMemberForm canCreate={canCreateAccounts} />
        </section>
      </div>
    </>
  );
}
