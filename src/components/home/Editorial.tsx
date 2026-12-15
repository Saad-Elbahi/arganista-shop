import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "@/components/icons";
import { Khatam, StarDivider } from "@/components/moroccan/Ornaments";

/** Our story: a tall arch-shaped boutique photo with a small round one overlapping, beside the text. */
export function SlowStory({ eyebrow, title, text, cta, href, photo, photoSmall, caption }: {
  eyebrow: string;
  title: string;
  text: string;
  cta: string;
  href: string;
  photo: string;
  photoSmall: string;
  caption: string;
}) {
  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-[1200px] items-center gap-14 px-6 py-20 sm:py-28 lg:grid-cols-[1fr_1.05fr] lg:gap-20 lg:px-10">
        <div className="relative mx-auto w-full max-w-[420px]">
          {/* thin offset arch outline */}
          <div aria-hidden className="arch absolute -inset-3 translate-x-4 translate-y-4 border border-leaf/40 rtl:-translate-x-4" />
          <div className="arch relative aspect-[3/4] overflow-hidden">
            <Image src={photo} alt={caption} fill sizes="(min-width: 1024px) 420px, 90vw" className="object-cover" />
          </div>
          <div className="absolute -bottom-8 -start-6 size-36 overflow-hidden rounded-full border-[6px] border-white shadow-[0_14px_30px_-14px_rgba(45,35,17,.5)] sm:size-44">
            <Image src={photoSmall} alt="" fill sizes="180px" className="object-cover" />
          </div>
        </div>

        <div>
          <p className="eyebrow text-leaf"><Khatam size={16} /> {eyebrow}</p>
          <h2 className="display mt-4 text-[38px] text-bark sm:text-[52px]">{title}</h2>
          <p className="mt-6 max-w-lg text-[15.5px] leading-[1.85] text-taupe">{text}</p>
          <p className="font-display mt-6 border-s-2 border-leaf/50 ps-4 text-[22px] italic text-bark/85">{caption}</p>
          <Link href={href} className="btn-bark mt-9">
            {cta} <ArrowIcon width={15} height={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}

/** Our essentials: four products under Moroccan arches, on a soft leaf-green band. */
export function Signatures({ eyebrow, title, cta, items }: {
  eyebrow: string;
  title: string;
  cta: string;
  items: { href: string; name: string; line: string; image: string }[];
}) {
  return (
    <section className="bg-leaf-soft py-20 sm:py-24">
      <div className="mx-auto max-w-[1300px] px-6 lg:px-10">
        <div className="text-center">
          <p className="eyebrow text-leaf">{eyebrow}</p>
          <h2 className="display mt-3 text-[36px] text-bark sm:text-[48px]">{title}</h2>
          <StarDivider className="mt-5 text-leaf!" />
        </div>
        <ul className="mt-14 grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-4 lg:gap-x-8">
          {items.map((it) => (
            <li key={it.href}>
              <Link href={it.href} className="group block text-center">
                <div className="arch relative mx-auto aspect-[3/4] overflow-hidden bg-white p-2 shadow-[0_18px_40px_-26px_rgba(45,35,17,.45)]">
                  <div className="arch relative h-full w-full overflow-hidden">
                    <Image src={it.image} alt={it.name} fill sizes="(min-width: 1024px) 280px, 45vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.05]" />
                  </div>
                </div>
                <h3 className="display mt-5 text-[21px] text-bark sm:text-[23px]">{it.name}</h3>
                <p className="mt-1.5 text-[13.5px] text-taupe">{it.line}</p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-leaf">
                  {cta} <ArrowIcon width={13} height={13} className="transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
