import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthAside } from "@/components/admin/AuthAside";
import { JoinForm } from "./JoinForm";

export const metadata: Metadata = { title: "Rejoindre l’équipe" };

export default function JoinPage() {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <AuthAside title="Bienvenue dans l’équipe Arganista." />
      <div className="flex items-center justify-center px-6 py-16">
        <Suspense>
          <JoinForm />
        </Suspense>
      </div>
    </div>
  );
}
