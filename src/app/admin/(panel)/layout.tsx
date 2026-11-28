import { requireStaff } from "@/lib/admin/auth";
import { AdminNav } from "@/components/admin/AdminNav";
import { signOut } from "../actions";

export const instant = false;

export default async function PanelLayout({ children }: LayoutProps<"/admin">) {
  const { supabase, staff } = await requireStaff();
  const { count } = await supabase.from("orders").select("id", { count: "exact", head: true }).eq("status", "new");

  return (
    <div className="min-h-screen bg-[#efeeeb]">
      <AdminNav role={staff.role} name={staff.name} email={staff.email} newOrders={count ?? 0} signOut={signOut} />
      <main className="px-4 pb-12 pt-6 sm:px-6 lg:pt-8 xl:ps-24">
        <div className="mx-auto max-w-[1400px]">{children}</div>
      </main>
    </div>
  );
}
