import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { alternates } from "@/lib/seo";
import { processSteps, processText as T, processVideo } from "@/data/process";
import { StepArt } from "@/components/process/StepArt";
import { Khatam, StarDivider } from "@/components/moroccan/Ornaments";
import { ArrowIcon } from "@/components/icons";

export async function generateMetadata({ params }: PageProps<"/[lang]/savoir-faire">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return { title: T.metaTitle[lang], description: T.metaDescription[lang], alternates: alternates(lang, "/savoir-faire") };
}

export default async function ProcessPage({ params }: PageProps<"/[lang]/savoir-faire">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const h = (p: string) => `/${lang}${p}`;

  return (
    <>
      {/* INTRO */}
      <section className="relative overflow-hidden bg-parchment px-6 pb-16 pt-20 text-center text-bark">
        <p className="eyebrow justify-center text-leaf"><Khatam size={16} /> {T.eyebrow[lang]}</p>
        <h1 className="display mt-4 text-[44px] sm:text-[64px]">{T.title[lang]}</h1>
        <p className="mx-auto mt-6 max-w-2xl text-[16px] leading-[1.85] text-taupe">{T.lead[lang]}</p>
        <StarDivider className="mt-8 text-leaf!" />
        {/* the six steps at a glance */}
        <ol className="mx-auto mt-12 flex max-w-4xl flex-wrap justify-center gap-x-6 gap-y-4">
          {processSteps.map((s, i) => (
            <li key={s.key}>
              <a href={`#${s.key}`} className="group flex items-center gap-2 text-[13px] text-bark/80 hover:text-leaf">
                <span className="flex size-7 items-center justify-center rounded-full border border-leaf/40 text-[12px] font-semibold text-leaf group-hover:bg-leaf group-hover:text-white">{i + 1}</span>
                {s.title[lang]}
              </a>
            </li>
          ))}
        </ol>
      </section>
      <div className="stitch bg-parchment" aria-hidden />

      {/* TIMELINE */}
      <section className="relative bg-white px-6 py-20 sm:py-24">
        {/* the green thread joining the steps */}
        <div aria-hidden className="absolute bottom-24 start-[2.35rem] top-24 w-px bg-gradient-to-b from-leaf/0 via-leaf/40 to-leaf/0 lg:start-1/2" />
        <ol className="relative mx-auto max-w-5xl space-y-20 sm:space-y-28">
          {processSteps.map((s, i) => {
            const flip = i % 2 === 1;
            return (
              <li key={s.key} id={s.key} className="reveal relative grid scroll-mt-28 items-center gap-8 ps-14 lg:grid-cols-2 lg:gap-24 lg:ps-0">
                {/* number on the thread */}
                <span className="absolute start-0 top-0 flex size-11 items-center justify-center rounded-full bg-leaf text-[15px] font-semibold text-white ring-8 ring-white lg:start-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 rtl:lg:translate-x-1/2">
                  {i + 1}
                </span>
                <div className={`relative mx-auto w-full max-w-[360px] ${flip ? "lg:order-2" : ""}`}>
                  <div aria-hidden className="arch absolute -inset-2.5 translate-x-3 translate-y-3 border border-leaf/35 rtl:-translate-x-3" />
                  <div className="arch relative aspect-[4/5] overflow-hidden bg-leaf-soft">
                    {s.photo ? (
                      <>
                        <Image src={s.photo} alt={s.title[lang]} fill sizes="(min-width: 1024px) 360px, 80vw" className="object-cover" />
                      </>
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center p-10 pt-14"><StepArt icon={s.icon} /></div>
                    )}
                  </div>
                </div>
                <div className={flip ? "lg:order-1 lg:text-end" : ""}>
                  <p className="eyebrow text-leaf">{T.stepLabel[lang]} {i + 1} / {processSteps.length}</p>
                  <h2 className="display mt-3 text-[34px] text-bark sm:text-[42px]">{s.title[lang]}</h2>
                  <p className={`mt-4 max-w-md text-[15.5px] leading-[1.85] text-taupe ${flip ? "lg:ms-auto" : ""}`}>{s.text[lang]}</p>
                  {s.note && <p className="font-display mt-4 text-[19px] italic text-leaf">{s.note[lang]}</p>}
                  {s.credit && (
                    <p className="mt-3 text-[11px] text-taupe/70">
                      <a href="https://commons.wikimedia.org/wiki/File:Argan_paste_making_in_Morocco.jpg" target="_blank" rel="noopener noreferrer" className="hover:underline">{s.credit}</a>
                    </p>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      {/* FILM (shown once a video is added in src/data/process.ts) */}
      {processVideo && (
        <section className="bg-parchment px-6 py-20 text-center">
          <h2 className="display text-[36px] text-bark sm:text-[46px]">{T.filmTitle[lang]}</h2>
          <div className="mx-auto mt-10 aspect-video max-w-4xl overflow-hidden rounded-lg bg-bark/10">
            {processVideo.endsWith(".mp4") ? (
              <video src={processVideo} controls playsInline preload="metadata" className="h-full w-full object-cover" />
            ) : (
              <iframe src={processVideo} title={T.filmTitle[lang]} allow="encrypted-media; picture-in-picture" allowFullScreen className="h-full w-full" />
            )}
          </div>
        </section>
      )}

      {/* NEXT */}
      <section className="bg-parchment px-6 py-16 text-center">
        <div className="flex flex-wrap justify-center gap-3">
          <Link href={h("/shop?c=huiles")} className="btn-primary">{T.shop[lang]}</Link>
          <Link href={h("/boutique-ourika")} className="btn-bark">{T.visit[lang]} <ArrowIcon width={15} height={15} /></Link>
        </div>
      </section>
    </>
  );
}
