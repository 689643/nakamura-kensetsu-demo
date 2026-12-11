import Image from "next/image";
import { ArrowLink, Ja, RiseLines, SectionLabel } from "@/components/ui/primitives";

const themes = [
  {
    en: "Environment",
    ja: "環境への取り組み",
    body: "建設副産物の再資源化と、低炭素型の資材・工法の採用を進めています。",
    figure: "−30",
    unit: "%",
    note: "CO₂排出量 2030年目標（DEMO）",
  },
  {
    en: "Community",
    ja: "地域社会への貢献",
    body: "災害時の緊急対応、地域の清掃活動、子どもたちへの現場見学会を続けています。",
    figure: "24",
    unit: "h",
    note: "災害対応 出動体制（DEMO）",
  },
  {
    en: "Sustainable Construction",
    ja: "持続可能な建設",
    body: "長寿命化を前提とした設計と維持管理で、つくったものを長く使える社会へ。",
    figure: "100",
    unit: "年",
    note: "百年使える建築を目指して",
  },
];

export function Sustainability() {
  return (
    <section id="sustainability" aria-labelledby="sustainability-title" className="bg-paper py-[clamp(6rem,12vw,11rem)]">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <SectionLabel index="06">Sustainability</SectionLabel>
            <RiseLines
              lines={["For the next", "hundred years."]}
              className="font-display mt-10 text-[clamp(2.8rem,6.8vw,6.8rem)] font-extrabold"
            />
            <h2 id="sustainability-title" className="mt-8 text-lg font-bold tracking-[0.12em]">
              <Ja>自然とともに、次の百年をつくる。</Ja>
            </h2>
            <p data-reveal className="reveal mt-4 max-w-lg text-sm leading-loose text-ink/75">
              豊かな自然は、信州の最大の財産です。私たちは建設という営みを通じて、環境・地域・未来への責任を果たします。
            </p>
            <div data-reveal className="reveal mt-10">
              <ArrowLink href="/sustainability">サステナビリティ</ArrowLink>
            </div>
          </div>
          <div data-reveal className="relative aspect-[16/10] overflow-hidden lg:col-span-5 lg:col-start-8 lg:aspect-auto">
            <Image
              src="/images/sustainability.jpg"
              alt="夕暮れの草原に並ぶ風力発電の風車（イメージ）"
              fill
              sizes="(min-width:1024px) 42vw, 100vw"
              className="zoom-media object-cover"
            />
          </div>
        </div>

        <ul className="mt-24 grid border-l border-line md:grid-cols-3">
          {themes.map((t, i) => (
            <li
              key={t.en}
              data-reveal
              className="reveal border-b border-r border-t border-line p-8 lg:p-12"
              style={{ "--delay": `${i * 100}ms` } as React.CSSProperties}
            >
              <p className="eyebrow text-stone">{t.en}</p>
              <p className="mt-10 flex items-baseline gap-1">
                <span className="font-display text-[clamp(3.6rem,6vw,5.5rem)] font-black">{t.figure}</span>
                <span className="text-lg font-bold">{t.unit}</span>
              </p>
              <p className="text-[0.7rem] text-stone">{t.note}</p>
              <h3 className="mt-10 text-lg font-bold tracking-[0.1em]">{t.ja}</h3>
              <p className="mt-3 text-sm leading-loose text-ink/75">{t.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
