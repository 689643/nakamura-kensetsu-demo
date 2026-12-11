import type { Metadata } from "next";
import Image from "next/image";
import { company, history, policies, presidentMessage, profileRows } from "@/data/company";
import { Chapter, SpecTable, SubPage } from "@/components/ui/SubPage";
import { Contours, Ja } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "企業情報",
  alternates: { canonical: "/about" },
  description: "中村建設の企業理念、代表メッセージ、会社概要、沿革、経営方針をご紹介します（架空企業のデモサイト）。",
};

const keywords = [
  { en: "Innovation", ja: "革新" },
  { en: "Architecture", ja: "建築" },
  { en: "Engineering", ja: "技術" },
  { en: "Construction", ja: "施工" },
  { en: "Future", ja: "未来" },
  { en: "Sustainability", ja: "持続性" },
  { en: "Trust", ja: "信頼" },
  { en: "Humanity", ja: "人間性" },
];

export default function AboutPage() {
  return (
    <SubPage
      en={["About", "Us"]}
      ja="企業情報"
      lead="1952年の創業以来、信州の道をひらき、橋を架け、人が集う建築をつくってきました。私たちの考え方と歩みをご紹介します。"
      image="/images/message.jpg"
      crumbs={[{ label: "企業情報" }]}
      anchors={[
        { label: "企業理念", href: "#philosophy" },
        { label: "代表メッセージ", href: "#message" },
        { label: "会社概要", href: "#profile" },
        { label: "沿革", href: "#history" },
        { label: "経営方針", href: "#policy" },
      ]}
    >
      <Chapter id="philosophy" no="01" en="Philosophy" ja="企業理念">
        <div className="grid gap-12 lg:grid-cols-12">
          <p
            data-reveal
            className="reveal text-[clamp(2rem,5vw,4.6rem)] font-bold leading-[1.35] tracking-[0.04em] lg:col-span-8 lg:col-start-4"
          >
            <Ja>{company.philosophy.title}</Ja>
          </p>
          <p data-reveal className="reveal text-[0.95rem] leading-[2.2] text-ink/80 lg:col-span-6 lg:col-start-4">
            {company.philosophy.body}
          </p>
        </div>
        <ul className="mt-20 grid grid-cols-2 border-l border-t border-line lg:grid-cols-4">
          {keywords.map((k, i) => (
            <li
              key={k.en}
              data-reveal
              className="reveal group border-b border-r border-line p-4 sm:p-6 lg:p-8"
              style={{ "--delay": `${i * 50}ms` } as React.CSSProperties}
            >
              <span className="font-display text-xs font-bold text-stone">{String(i + 1).padStart(2, "0")}</span>
              <p className="font-display mt-8 text-[clamp(0.95rem,2.2vw,1.6rem)] font-extrabold uppercase transition-colors group-hover:text-accent">
                {k.en}
              </p>
              <p className="mt-1 text-xs text-stone">{k.ja}</p>
            </li>
          ))}
        </ul>
      </Chapter>

      <Chapter id="message" no="02" en="Message" ja="代表メッセージ" tone="dark" className="relative overflow-hidden">
        <Contours className="pointer-events-none absolute -right-[25vw] top-0 h-[70vw] w-[70vw] text-white/[0.06]" />
        <div className="relative grid gap-12 lg:grid-cols-12">
          <p data-reveal className="reveal text-[clamp(1.5rem,3vw,2.6rem)] font-bold leading-relaxed tracking-[0.06em] lg:col-span-5 lg:col-start-4">
            <Ja>{presidentMessage.heading}</Ja>
          </p>
          <div className="space-y-6 lg:col-span-4">
            {presidentMessage.body.map((p) => (
              <p key={p.slice(0, 12)} data-reveal className="reveal text-sm leading-[2.2] text-white/80">
                {p}
              </p>
            ))}
            <p data-reveal className="reveal pt-6 text-right">
              <span className="block text-xs text-white/60">{company.representative.title}</span>
              <span className="mt-1 block text-xl font-bold tracking-[0.2em]">{company.representative.name}</span>
              <span className="mt-2 block text-[0.7rem] text-white/40">※ 架空の人物です</span>
            </p>
          </div>
        </div>
      </Chapter>

      <Chapter id="profile" no="03" en="Company Profile" ja="会社概要">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8 lg:col-start-4">
            <SpecTable rows={profileRows} />
            <p className="mt-6 text-[0.7rem] text-stone">※ 掲載情報はすべてデモ用の架空データです。</p>
          </div>
        </div>
      </Chapter>

      <Chapter id="history" no="04" en="History" ja="沿革" tone="mist">
        <ol className="relative grid gap-0 lg:grid-cols-12">
          {history.map((h) => (
            <li
              key={h.year}
              data-reveal
              className="reveal grid grid-cols-[6.5rem_1fr] gap-6 border-t border-ink/15 py-8 sm:grid-cols-[10rem_1fr] lg:col-span-9 lg:col-start-4"
            >
              <span className="font-display text-[clamp(2.2rem,4vw,3.6rem)] font-black">{h.year}</span>
              <div className="pt-2">
                <h3 className="text-lg font-bold tracking-[0.08em]">{h.title}</h3>
                <p className="mt-2 text-sm leading-loose text-ink/75">{h.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Chapter>

      <Chapter id="policy" no="05" en="Management Policy" ja="経営方針">
        <div className="grid gap-12 lg:grid-cols-12">
          <div data-reveal className="relative hidden aspect-[3/4] overflow-hidden lg:col-span-3 lg:block">
            <Image src="/images/project-02.jpg" alt="橋脚の鉄筋を組む技術者たち（イメージ）" fill sizes="25vw" className="zoom-media object-cover" />
          </div>
          <ul className="grid gap-px bg-line sm:grid-cols-2 lg:col-span-8 lg:col-start-5">
            {policies.map((p) => (
              <li key={p.no} data-reveal className="reveal bg-paper p-8 lg:p-10">
                <span aria-hidden="true" className="font-display text-5xl font-black text-ink/10">{p.no}</span>
                <h3 className="mt-6 text-xl font-bold tracking-[0.08em]">{p.title}</h3>
                <p className="mt-4 text-sm leading-[2.1] text-ink/75">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </Chapter>
    </SubPage>
  );
}
