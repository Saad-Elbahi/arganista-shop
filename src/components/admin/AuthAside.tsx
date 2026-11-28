import Image from "next/image";
import { site } from "@/config/site";

/** Left panel of the admin sign-in pages: real photos of the Arganista boutique in Ourika. */
export function AuthAside({ title }: { title: string }) {
  const b = site.boutique;
  return (
    <div className="relative hidden overflow-hidden bg-[#1c140d] lg:block">
      <Image src="/images/boutique/etageres.jpg" alt="Boutique Arganista — étagères de soins à l’argan" fill priority sizes="50vw" className="object-cover" />
      {/* warm, deep grading so the text reads well */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/10 to-[#1c140d]/95" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,transparent_40%,rgba(28,20,13,.55))]" />

      <div className="absolute inset-x-12 top-10 flex items-center justify-between text-cream/90">
        <p className="text-[11px] font-semibold uppercase tracking-[0.32em]">Arganista · Espace équipe</p>
        <p className="font-ruqaa text-2xl text-copper-soft" lang="ar" dir="rtl">{b.nameAr}</p>
      </div>

      <div className="absolute inset-x-12 bottom-12 flex items-end justify-between gap-10">
        <div className="max-w-md text-cream">
          <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-copper-soft">
            <span className="h-px w-8 bg-copper-soft/70" /> Notre boutique · Setti Fadma, Ourika
          </p>
          <p className="mt-4 font-serif text-[40px] leading-[1.1] tracking-[-0.01em]">{title}</p>
          <p className="mt-4 text-sm text-cream/70">Ouvert tous les jours, {b.opens} – {b.closes}</p>
        </div>
        {/* the shop front, framed in a Moorish arch */}
        <div className="arch hidden shrink-0 border border-copper-soft/60 p-1.5 xl:block">
          <div className="arch relative h-44 w-32 overflow-hidden">
            <Image src="/images/boutique/facade.jpg" alt="Façade de la boutique Arganista à Setti Fadma" fill sizes="128px" className="object-cover" />
          </div>
        </div>
      </div>
    </div>
  );
}
