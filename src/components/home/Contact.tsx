import Link from "next/link";
import { company } from "@/data/company";
import { Arrow, Contours, RiseLines, SectionLabel } from "@/components/ui/primitives";

const routes = [
  { href: "/contact#form", en: "General Inquiry", ja: "お問い合わせ", body: "会社・採用・取材など、各種お問い合わせはこちらから。" },
  { href: "/contact?type=consultation#form", en: "Project Consultation", ja: "工事・事業に関するご相談", body: "建築・土木の計画段階から、お気軽にご相談ください。" },
];

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden bg-navy-deep py-[clamp(6rem,12vw,11rem)] text-white">
      <Contours className="pointer-events-none absolute -bottom-[30vw] -left-[15vw] h-[80vw] w-[80vw] text-white/[0.07]" />
      <div className="container-x relative">
        <SectionLabel index="09" tone="light">
          Contact
        </SectionLabel>
        <RiseLines
          lines={["Let’s build", <>together<span className="text-accent">.</span></>]}
          className="font-display mt-10 text-[clamp(3.2rem,10vw,10.5rem)] font-black"
        />
        <h2 id="contact-title" className="mt-8 text-lg font-bold tracking-[0.12em]">
          お問い合わせ
        </h2>

        <div className="mt-16 grid gap-4 md:grid-cols-2">
          {routes.map((r) => (
            <Link
              key={r.en}
              href={r.href}
              data-reveal
              className="reveal group relative flex min-h-[200px] flex-col justify-between md:min-h-[260px] border border-white/20 p-8 transition-colors duration-500 hover:border-accent hover:bg-accent hover:text-ink lg:p-12"
            >
              <p className="eyebrow text-white/60 group-hover:text-ink">{r.en}</p>
              <div className="mt-12 flex items-end justify-between gap-6">
                <div>
                  <h3 className="text-[clamp(1.3rem,2.2vw,1.9rem)] font-bold tracking-[0.08em]">{r.ja}</h3>
                  <p className="mt-3 text-sm text-white/70 group-hover:text-ink">{r.body}</p>
                </div>
                <Arrow className="h-4 w-12 shrink-0 transition-transform duration-500 group-hover:translate-x-2" />
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/15 pt-8 md:flex-row md:items-baseline md:gap-10">
          <p className="eyebrow text-white/50">Tel</p>
          <p className="font-display text-[clamp(1.8rem,3.4vw,2.8rem)] font-bold tracking-[0.02em]">{company.tel}</p>
          <p className="text-xs text-white/50">受付時間 平日 8:30–17:30（DEMO・架空の番号です）</p>
        </div>
      </div>
    </section>
  );
}
