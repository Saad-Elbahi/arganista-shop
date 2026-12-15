import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "@/components/icons";

/** "Made slowly" story block on bark, followed by a full-bleed boutique photo that melts into the bark. */
export function SlowStory({ eyebrow, title, text, cta, href, photo, caption }: {
  eyebrow: string;
  title: string;
  text: string;
  cta: string;
  href: string;
  photo: string;
  caption: string;
}) {
  return (
    <section className="bg-bark text-parchment">
      <div className="mx-auto max-w-[1200px] px-6 pb-16 pt-20 sm:pt-28 lg:px-10">
        <p className="eyebrow text-parchment/70">{eyebrow}</p>
        <h2 className="display mt-5 max-w-3xl text-[30px] sm:text-[46px]">{title}</h2>
        <div className="mt-8 h-px w-full bg-parchment/25" />
        <p className="mt-8 max-w-xl text-[15.5px] font-light leading-[1.9] text-parchment/85">{text}</p>
        <Link href={href} className="btn-bark mt-9">
          {cta} <ArrowIcon width={15} height={15} />
        </Link>
      </div>
      <div className="relative h-[68vh] min-h-[380px] w-full">
        <Image src={photo} alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-bark via-bark/10 to-bark" />
        <p className="display absolute bottom-10 start-6 max-w-xl text-[22px] text-parchment sm:start-10 sm:text-[30px] lg:start-[max(2.5rem,calc((100vw-1200px)/2+2.5rem))]">{caption}</p>
      </div>
    </section>
  );
}

/** Large product features: big photo, wide title with an arrow, one line underneath, numbered. */
export function Signatures({ eyebrow, title, items }: {
  eyebrow: string;
  title: string;
  items: { href: string; name: string; line: string; image: string }[];
}) {
  const total = String(items.length).padStart(2, "0");
  return (
    <section className="bg-bark pb-24 text-parchment">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <div className="flex items-end justify-between gap-6 border-b border-parchment/25 pb-6">
          <div>
            <p className="eyebrow text-parchment/70">{eyebrow}</p>
            <h2 className="display mt-4 text-[28px] sm:text-[40px]">{title}</h2>
          </div>
        </div>
        <ul className="mt-12 grid gap-x-10 gap-y-16 sm:grid-cols-2">
          {items.map((it, i) => (
            <li key={it.href} className={i % 2 === 1 ? "sm:mt-24" : ""}>
              <Link href={it.href} className="group block">
                <div className="flex items-center justify-between text-[11px] tracking-[0.2em] text-parchment/60">
                  <span>{String(i + 1).padStart(2, "0")} / {total}</span>
                </div>
                <div className="relative mt-3 aspect-[4/5] overflow-hidden rounded-[3px] bg-parchment">
                  <Image src={it.image} alt={it.name} fill sizes="(min-width: 640px) 45vw, 100vw" className="object-cover transition-transform duration-[1.2s] group-hover:scale-[1.04]" />
                </div>
                <div className="mt-6 flex items-center justify-between gap-4">
                  <h3 className="display text-[17px] sm:text-[19px]">{it.name}</h3>
                  <ArrowIcon width={20} height={20} className="shrink-0 transition-transform group-hover:translate-x-1.5 rtl:group-hover:-translate-x-1.5" />
                </div>
                <p className="mt-3 text-sm font-light text-parchment/75">{it.line}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
