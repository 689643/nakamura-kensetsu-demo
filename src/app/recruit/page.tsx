import type { Metadata } from "next";
import Image from "next/image";
import { environment, jobs, people, programs, recruitMessage } from "@/data/recruit";
import { company } from "@/data/company";
import { Chapter, SpecTable, SubPage } from "@/components/ui/SubPage";
import { ArrowLink } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "採用情報",
  alternates: { canonical: "/recruit" },
  description: "中村建設の採用情報。代表メッセージ、社員紹介、働く環境、募集要項をご紹介します（架空企業のデモサイト）。",
};

export default function RecruitPage() {
  return (
    <SubPage
      en={["Build your", "future."]}
      ja="採用情報"
      lead="つくる人を、つくる会社。信州の未来を一緒に建設する仲間を募集しています。"
      image="/images/recruit.jpg"
      crumbs={[{ label: "採用情報" }]}
      anchors={[
        { label: "代表メッセージ", href: "#message" },
        { label: "社員紹介", href: "#people" },
        { label: "働く環境", href: "#environment" },
        { label: "募集要項", href: "#jobs" },
      ]}
    >
      <Chapter id="message" no="01" en="Message" ja={recruitMessage.heading}>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6 lg:col-start-4">
            {recruitMessage.body.map((p) => (
              <p key={p.slice(0, 12)} data-reveal className="reveal text-[0.95rem] leading-[2.2] text-ink/80">
                {p}
              </p>
            ))}
            <p data-reveal className="reveal pt-4 text-right text-sm">
              {company.representative.title}　<span className="text-lg font-bold tracking-[0.2em]">{company.representative.name}</span>
              <span className="block text-[0.7rem] text-stone">※ 架空の人物です</span>
            </p>
          </div>
        </div>
      </Chapter>

      <Chapter id="people" no="02" en="People" ja="社員紹介" tone="dark">
        <ul className="grid gap-6 lg:grid-cols-3">
          {people.map((p, i) => (
            <li
              key={p.initial}
              data-reveal
              className="reveal flex flex-col border border-white/15 p-8 lg:p-10"
              style={{ "--delay": `${i * 90}ms` } as React.CSSProperties}
            >
              <span aria-hidden className="font-display text-[clamp(3.5rem,6vw,5.5rem)] font-black text-white/15">
                {p.initial}
              </span>
              <p className="mt-6 text-lg font-bold leading-relaxed tracking-[0.04em]">「{p.quote}」</p>
              <p className="mt-6 text-sm leading-[2.1] text-white/75">{p.body}</p>
              <p className="mt-auto border-t border-white/15 pt-6 text-xs text-white/60">
                {p.role}／{p.joined}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-[0.7rem] text-white/50">※ 掲載している社員はすべて架空の人物です。</p>
      </Chapter>

      <Chapter id="environment" no="03" en="Environment" ja="働く環境">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {environment.map((e) => (
            <div key={e.label} data-reveal className="reveal border-t border-ink pt-5">
              <p className="text-xs text-stone">{e.label}</p>
              <p className="mt-3 flex items-baseline gap-1">
                <span className="font-display text-[clamp(2.2rem,5vw,4.5rem)] font-black">{e.value}</span>
                <span className="text-sm font-bold">{e.unit}</span>
              </p>
            </div>
          ))}
        </div>
        <div className="mt-20 grid gap-12 lg:grid-cols-12">
          <div data-reveal className="relative aspect-[4/3] overflow-hidden lg:col-span-5">
            <Image src="/images/project-04.jpg" alt="ICT建機が稼働する造成現場（イメージ）" fill sizes="(min-width:1024px) 40vw, 100vw" className="zoom-media object-cover" />
          </div>
          <ul className="grid gap-px bg-line sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
            {programs.map((p) => (
              <li key={p.title} data-reveal className="reveal bg-paper p-6 lg:p-8">
                <h3 className="font-bold tracking-[0.08em]">{p.title}</h3>
                <p className="mt-2 text-sm leading-loose text-ink/75">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </Chapter>

      <Chapter id="jobs" no="04" en="Jobs" ja="募集要項" tone="mist">
        <div className="space-y-16">
          {jobs.map((j) => (
            <div key={j.title} data-reveal className="reveal grid gap-6 lg:grid-cols-12">
              <h3 className="text-lg font-bold leading-relaxed tracking-[0.06em] lg:col-span-3">{j.title}</h3>
              <div className="lg:col-span-8 lg:col-start-5">
                <SpecTable rows={j.rows} />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-16 flex flex-col gap-4 sm:flex-row">
          <ArrowLink href="/contact?type=recruit#form" accent>
            エントリー・お問い合わせ
          </ArrowLink>
        </div>
        <p className="mt-6 text-[0.7rem] text-stone">※ DEMOサイトのため、実際の募集は行っていません。</p>
      </Chapter>
    </SubPage>
  );
}
