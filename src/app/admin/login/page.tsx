import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthAside } from "@/components/admin/AuthAside";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = { title: "Connexion" };

export default function LoginPage() {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <AuthAside title="Gérez la boutique Arganista en toute simplicité." />
      <div className="flex items-center justify-center px-6 py-16">
        <Suspense>
          <LoginForm />
        </Suspense>
      </div>
    </div>
  );
}
