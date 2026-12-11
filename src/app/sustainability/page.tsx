import type { Metadata } from "next";
import Image from "next/image";
import { Chapter, SubPage } from "@/components/ui/SubPage";

export const metadata: Metadata = {
  title: "サステナビリティ",
  alternates: { canonical: "/sustainability" },
  description: "中村建設の環境への取り組み、地域社会への貢献、持続可能な建設についてご紹介します（架空企業のデモサイト）。",
};

function ThemeList({ items }: { items: { title: string; body: string }[] }) {
  return (
    <ul className="border-t border-line">
      {items.map((it) => (
        <li key={it.title} data-reveal className="reveal grid gap-2 border-b border-line py-6 sm:grid-cols-[14rem_1fr] sm:gap-8">
          <h3 className="font-bold tracking-[0.08em]">{it.title}</h3>
          <p className="text-sm leading-loose text-ink/75">{it.body}</p>
        </li>
      ))}
    </ul>
  );
}

export default function SustainabilityPage() {
  return (
    <SubPage
      en={["Sustain-", "ability"]}
      ja="サステナビリティ"
      lead="豊かな自然は、信州の最大の財産です。建設という営みを通じて、環境・地域・未来への責任を果たしていきます。"
      image="/images/sustainability.jpg"
      crumbs={[{ label: "サステナビリティ" }]}
      anchors={[
        { label: "環境への取り組み", href: "#environment" },
        { label: "地域社会への貢献", href: "#community" },
        { label: "持続可能な建設", href: "#construction" },
      ]}
    >
      <Chapter id="environment" no="01" en="Environment" ja="環境への取り組み">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p data-reveal className="reveal flex items-baseline gap-1">
              <span className="font-display text-[clamp(5rem,12vw,10rem)] font-black">−30</span>
              <span className="text-2xl font-bold">%</span>
            </p>
            <p className="text-sm text-stone">CO₂排出量削減目標（2030年・2020年比／DEMO）</p>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <ThemeList
              items={[
                { title: "低炭素型資材の採用", body: "高炉スラグなどを用いた低炭素型コンクリートの採用を拡大しています。" },
                { title: "建設副産物の再資源化", body: "現場で発生するコンクリート殻・木くず等の分別を徹底し、再資源化率の向上に努めています。" },
                { title: "建設機械の省エネ化", body: "ハイブリッド・電動建機の導入と、アイドリングストップの徹底を進めています。" },
                { title: "生態系への配慮", body: "山岳地・河川での工事では、動植物の調査を行い、影響を最小限に抑える施工を計画します。" },
              ]}
            />
          </div>
        </div>
      </Chapter>

      <section aria-hidden className="relative h-[60svh] overflow-hidden">
        <div data-reveal className="absolute inset-0">
          <Image src="/images/project-06.jpg" alt="" fill sizes="100vw" className="zoom-media object-cover" />
        </div>
        <div className="absolute inset-0 bg-navy-deep/30" />
        <p className="font-display container-x absolute inset-x-0 bottom-10 text-[clamp(2.4rem,7vw,7rem)] font-black text-white">
          With nature<span className="text-accent">.</span>
        </p>
      </section>

      <Chapter id="community" no="02" en="Community" ja="地域社会への貢献" tone="mist">
        <ul className="grid gap-px bg-ink/15 md:grid-cols-3">
          {[
            { v: "24h", t: "災害時の緊急対応", b: "大雨や大雪の際には、24時間体制で道路啓開・応急復旧にあたります（DEMO）。" },
            { v: "40+", t: "現場見学会・出前授業", b: "地域の小中学生・高校生を対象に、年間40回以上の見学会を開催しています（DEMO）。" },
            { v: "12", t: "地域清掃・保全活動", b: "社員有志による河川清掃や森林保全活動を、毎月続けています（DEMO）。" },
          ].map((c) => (
            <li key={c.t} data-reveal className="reveal bg-mist p-8 lg:p-10">
              <p className="font-display text-[clamp(3rem,5vw,4.5rem)] font-black">{c.v}</p>
              <h3 className="mt-6 text-lg font-bold tracking-[0.08em]">{c.t}</h3>
              <p className="mt-3 text-sm leading-[2.1] text-ink/75">{c.b}</p>
            </li>
          ))}
        </ul>
      </Chapter>

      <Chapter id="construction" no="03" en="Sustainable Construction" ja="持続可能な建設">
        <div className="grid gap-12 lg:grid-cols-12">
          <p data-reveal className="reveal text-[clamp(1.4rem,2.6vw,2.2rem)] font-bold leading-relaxed tracking-[0.06em] lg:col-span-5">
            つくって終わりではなく、
            <br />
            百年使い続けられるものを。
          </p>
          <div className="lg:col-span-6 lg:col-start-7">
            <ThemeList
              items={[
                { title: "長寿命化を前提とした設計", body: "更新しやすい設備計画や、耐久性の高い材料選定で、建物とインフラの寿命を延ばします。" },
                { title: "維持管理・点検", body: "引渡し後も定期点検を行い、早期の補修で大規模な改修を防ぎます。" },
                { title: "担い手の育成", body: "技術を次世代へつなぐため、若手育成と働きやすい環境づくりに投資しています。" },
              ]}
            />
          </div>
        </div>
      </Chapter>
    </SubPage>
  );
}
