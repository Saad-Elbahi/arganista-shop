import type { Metadata } from "next";
import { Suspense } from "react";
import { JoinForm } from "./JoinForm";

export const metadata: Metadata = { title: "Rejoindre l’équipe" };

export default function JoinPage() {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-leaf-dark lg:block">
        {/* eslint-disable-next-line @next/next/no-img-element -- decorative background */}
        <img src="/images/boutique/interieur.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-t from-leaf-dark via-leaf-dark/40 to-transparent" />
        <div className="absolute bottom-12 start-12 max-w-sm text-cream">
          <p className="text-[11px] uppercase tracking-[0.3em] text-copper-soft">Espace équipe</p>
          <p className="mt-3 font-serif text-4xl leading-tight">Bienvenue dans l’équipe Arganista.</p>
        </div>
      </div>
      <div className="flex items-center justify-center px-6 py-16">
        <Suspense>
          <JoinForm />
        </Suspense>
      </div>
    </div>
  );
}
