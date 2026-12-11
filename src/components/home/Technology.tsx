import Image from "next/image";
import { ArrowLink, RiseLines, SectionLabel } from "@/components/ui/primitives";

const pillars = [
  {
    no: "01",
    en: "Engineering",
    ja: "技術力",
    body: "急峻な地形、寒冷な気候。信州の厳しい条件で培った施工技術を、建築・土木の両分野に展開しています。",
  },
  {
    no: "02",
    en: "Quality",
    ja: "品質管理",
    body: "施工の各段階で検査基準を設け、記録をデジタルで一元管理。完成後も見えない部分の品質に責任を持ちます。",
  },
  {
    no: "03",
    en: "Safety",
    ja: "安全管理",
    body: "危険予知活動とセンサーによる現場モニタリングを組み合わせ、働く人すべての安全を最優先にしています。",
  },
  {
    no: "04",
    en: "Digital",
    ja: "DXへの取り組み",
    body: "BIM/CIM、ドローン測量、遠隔臨場を導入。データでつながる現場が、生産性と働き方を変えていきます。",
  },
];

export function Technology() {
  return (
    <section id="technology" aria-labelledby="technology-title" className="relative bg-mist py-[clamp(6rem,12vw,11rem)]">
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionLabel index="04">Technology</SectionLabel>
            <RiseLines
              lines={["Precision", "is a promise."]}
              className="font-display mt-10 text-[clamp(2.8rem,6.4vw,6.4rem)] font-extrabold"
            />
            <h2 id="technology-title" className="mt-8 text-lg font-bold tracking-[0.12em]">
              技術・品質・安全
            </h2>
            <p data-reveal className="reveal mt-4 max-w-md text-sm leading-loose text-ink/75">
              確かな精度は、社会との約束です。見えなくなる部分にこそ、技術と誠実さを注ぎます。
            </p>
            <div data-reveal className="reveal relative mt-12 hidden aspect-[4/3] overflow-hidden lg:block">
              <Image
                src="/images/technology.jpg"
                alt="工具を手に精密な作業を行う技術者（イメージ）"
                fill
                sizes="40vw"
                className="zoom-media object-cover"
              />
            </div>
          </div>
        </div>

        <ol className="lg:col-span-6 lg:col-start-7">
          {pillars.map((p) => (
            <li key={p.no} data-reveal className="reveal group border-t border-ink/20 py-12 first:border-t-ink lg:py-16">
              <div className="flex items-start gap-5 sm:gap-8">
                <span aria-hidden="true" className="font-display shrink-0 whitespace-nowrap text-[clamp(2.8rem,7vw,6rem)] font-black text-ink/10 transition-colors duration-500 group-hover:text-accent">
                  {p.no}
                </span>
                <div className="pt-2">
                  <p className="eyebrow text-stone">{p.en}</p>
                  <h3 className="mt-3 text-2xl font-bold tracking-[0.1em]">{p.ja}</h3>
                  <p className="mt-5 text-sm leading-[2.1] text-ink/75">{p.body}</p>
                </div>
              </div>
            </li>
          ))}
          <li className="border-t border-ink/20 pt-12">
            <ArrowLink href="/technology">技術への取り組み</ArrowLink>
          </li>
        </ol>
      </div>
    </section>
  );
}
