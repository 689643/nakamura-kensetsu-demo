import Image from "next/image";
import Link from "next/link";
import { Arrow, RiseLines, SectionLabel } from "@/components/ui/primitives";

const businesses = [
  {
    no: "01",
    en: ["Archi-", "tecture"],
    ja: "建築事業",
    lead: "人が集い、働き、暮らす場所を。設計段階から参画し、土地と用途にふさわしい建築をかたちにします。",
    fields: ["公共・文化施設", "オフィス・研究施設", "宿泊・商業施設", "集合住宅"],
    image: "/images/business-architecture.jpg",
    alt: "白い外壁が連なる現代建築（イメージ）",
    href: "/business#architecture",
  },
  {
    no: "02",
    en: ["Civil", "Engineering"],
    ja: "土木事業",
    lead: "険しい山と豊かな川をもつ信州で、道路・橋梁・河川・砂防の工事を通じて、暮らしと安全を支えます。",
    fields: ["道路・造成", "橋梁", "河川・護岸", "砂防・治山"],
    image: "/images/business-civil.jpg",
    alt: "大規模な基礎工事が進む建設現場を俯瞰した様子（イメージ）",
    href: "/business#civil",
  },
];

export function Business() {
  return (
    <section
      id="business"
      aria-labelledby="business-title"
      className="relative bg-navy py-[clamp(6rem,12vw,11rem)] text-white"
    >
      <div className="container-x">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionLabel index="02" tone="light">
              Business
            </SectionLabel>
            <RiseLines
              lines={["Two Disciplines,", "One Future."]}
              className="font-display mt-10 text-[clamp(2.8rem,7.5vw,7.5rem)] font-extrabold"
            />
            <h2 id="business-title" className="sr-only">
              事業紹介
            </h2>
          </div>
          <p data-reveal className="reveal max-w-sm text-sm leading-loose text-white/70">
            建築と土木。スケールも手法も異なるふたつの技術を一社に持つことで、まちづくりの全体を見渡した提案ができます。
          </p>
        </div>

        <div className="mt-20 grid gap-16 md:grid-cols-2 md:gap-6">
          {businesses.map((b, i) => (
            <article
              key={b.no}
              className={`group relative has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-accent ${i === 1 ? "md:mt-24 lg:mt-40" : ""}`}
            >
              <div>
                <div data-reveal className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={b.image}
                    alt={b.alt}
                    fill
                    sizes="(min-width:1024px) 50vw, 100vw"
                    className="zoom-media object-cover"
                  />
                  <div className="absolute inset-0 bg-navy-deep/20 transition-colors duration-700 group-hover:bg-navy-deep/0" />
                  <span className="font-display absolute left-6 top-6 text-sm font-bold tracking-[0.2em]">{b.no}</span>
                </div>

                <div className="relative -mt-[0.62em] text-[clamp(2.5rem,5.6vw,6rem)]">
                  <h3 className="font-display font-black uppercase">
                    {b.en.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </h3>
                </div>

                <div className="mt-8 grid gap-6 sm:grid-cols-[auto_1fr] sm:gap-10">
                  <p className="text-lg font-bold tracking-[0.12em]">
                    <Link href={b.href} className="after:absolute after:inset-0 focus-visible:outline-none">
                      {b.ja}
                    </Link>
                  </p>
                  <div>
                    <p className="text-sm leading-loose text-white/75">{b.lead}</p>
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {b.fields.map((f) => (
                        <li key={f} className="border border-white/25 px-3 py-1 text-xs text-white/80">
                          {f}
                        </li>
                      ))}
                    </ul>
                    <span
                      aria-hidden="true"
                      className="mt-8 inline-flex items-center gap-4 text-sm font-medium tracking-wider"
                    >
                      詳しく見る
                      <Arrow className="transition-transform duration-500 group-hover:translate-x-1.5" />
                    </span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* その他の事業 */}
        <div className="mt-28 grid border-t border-white/15 sm:grid-cols-2">
          {[
            {
              en: "Construction Management",
              ja: "施工・管理",
              body: "工程・品質・コストを一元管理し、プロジェクトを確実に完成へ導きます。",
            },
            {
              en: "Renewal",
              ja: "リニューアル事業",
              body: "耐震改修や用途変更で、既存の建物に新しい価値と寿命を与えます。",
            },
          ].map((s, i) => (
            <div
              key={s.en}
              data-reveal
              className={`reveal border-b border-white/15 py-10 sm:pr-10 ${i === 1 ? "sm:border-l sm:pl-10" : ""}`}
            >
              <p className="eyebrow text-white/50">{s.en}</p>
              <h3 className="mt-4 text-xl font-bold tracking-[0.1em]">{s.ja}</h3>
              <p className="mt-3 text-sm leading-loose text-white/70">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
