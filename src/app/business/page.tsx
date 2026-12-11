import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { categoryLabel, projects, type ProjectCategory } from "@/data/projects";
import { Chapter, SubPage } from "@/components/ui/SubPage";
import { ArrowLink } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "事業紹介",
  alternates: { canonical: "/business" },
  description: "中村建設の建築事業・土木事業・施工管理・リニューアル事業をご紹介します（架空企業のデモサイト）。",
};

const flow = ["企画・調査", "設計", "施工計画", "施工", "検査・引渡し", "維持管理"];

function RelatedProjects({ category }: { category: ProjectCategory }) {
  const list = projects.filter((p) => p.category === category).slice(0, 3);
  return (
    <ul className="mt-16 grid gap-6 sm:grid-cols-3">
      {list.map((p) => (
        <li key={p.slug}>
          <Link href={`/projects/${p.slug}`} className="group block">
            <div className="relative aspect-[4/3] overflow-hidden bg-mist">
              <Image
                src={p.image}
                alt={p.alt}
                fill
                sizes="(min-width:640px) 33vw, 100vw"
                className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-105"
              />
            </div>
            <p className="eyebrow mt-4 opacity-70">{categoryLabel[p.category].en}</p>
            <p className="mt-2 font-bold tracking-[0.06em] group-hover:text-accent">{p.name}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function Discipline({
  image,
  alt,
  lead,
  fields,
  reverse = false,
}: {
  image: string;
  alt: string;
  lead: string;
  fields: { title: string; body: string }[];
  reverse?: boolean;
}) {
  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
      <div data-reveal className={`relative aspect-[4/3] overflow-hidden lg:col-span-6 ${reverse ? "lg:order-2 lg:col-start-7" : ""}`}>
        <Image src={image} alt={alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="zoom-media object-cover" />
      </div>
      <div className={`lg:col-span-5 ${reverse ? "lg:col-start-1 lg:row-start-1" : "lg:col-start-8"}`}>
        <p data-reveal className="reveal text-[0.95rem] leading-[2.2]">
          {lead}
        </p>
        <ul className="mt-10 border-t border-current/15">
          {fields.map((f) => (
            <li key={f.title} data-reveal className="reveal border-b border-current/15 py-5">
              <h3 className="font-bold tracking-[0.08em]">{f.title}</h3>
              <p className="mt-1 text-sm leading-loose opacity-75">{f.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function BusinessPage() {
  return (
    <SubPage
      en={["Business"]}
      ja="事業紹介"
      lead="建築と土木。ふたつの技術を一社に持つことで、建物単体ではなく、まちと暮らしの全体を見渡した提案を行います。"
      image="/images/business-architecture.jpg"
      crumbs={[{ label: "事業紹介" }]}
      anchors={[
        { label: "建築事業", href: "#architecture" },
        { label: "土木事業", href: "#civil" },
        { label: "施工・管理", href: "#management" },
        { label: "リニューアル事業", href: "#renewal" },
      ]}
    >
      <Chapter id="architecture" no="01" en="Architecture" ja="建築事業 — 人が集い、働き、暮らす場所を。">
        <Discipline
          image="/images/business-architecture.jpg"
          alt="白い外壁が連なる現代建築（イメージ）"
          lead="公共施設から研究施設、宿泊施設、集合住宅まで。設計段階から参画し、敷地の条件や用途、地域の気候にふさわしい建築をかたちにします。"
          fields={[
            { title: "公共・文化施設", body: "学校、図書館、文化施設など、地域の拠点となる建築。" },
            { title: "オフィス・研究施設", body: "働き方の変化に応える、フレキシブルで快適な空間。" },
            { title: "宿泊・商業施設", body: "信州の自然と調和し、訪れる人の記憶に残る建築。" },
            { title: "集合住宅", body: "寒冷地の暮らしを支える、高断熱・長寿命の住まい。" },
          ]}
        />
        <RelatedProjects category="architecture" />
      </Chapter>

      <Chapter id="civil" no="02" en="Civil Engineering" ja="土木事業 — 暮らしの土台と、安全を支える。" tone="dark">
        <Discipline
          reverse
          image="/images/business-civil.jpg"
          alt="大規模な基礎工事が進む建設現場（イメージ）"
          lead="険しい山と豊かな川をもつ信州で、道路・橋梁・河川・砂防の工事を担ってきました。災害に強く、次の世代まで使い続けられるインフラを築きます。"
          fields={[
            { title: "道路・造成", body: "ICT施工による高精度で効率的な道路・宅地造成。" },
            { title: "橋梁", body: "山岳地の厳しい条件下での下部工・上部工。" },
            { title: "河川・護岸", body: "治水と環境保全を両立する河川整備。" },
            { title: "砂防・治山", body: "土砂災害から集落を守る施設の整備。" },
          ]}
        />
        <RelatedProjects category="civil" />
      </Chapter>

      <Chapter id="management" no="03" en="Construction Management" ja="施工・管理 — 計画から引渡し、その先まで。" tone="mist">
        <p data-reveal className="reveal max-w-2xl text-[0.95rem] leading-[2.2] text-ink/80">
          工程・品質・コスト・安全を一元的に管理し、プロジェクトを確実に完成へと導きます。完成後の点検・維持管理まで、長く寄り添うのが私たちの流儀です。
        </p>
        <ol className="mt-14 grid grid-cols-2 gap-px bg-ink/15 sm:grid-cols-3 lg:grid-cols-6">
          {flow.map((f, i) => (
            <li key={f} data-reveal className="reveal bg-mist p-6" style={{ "--delay": `${i * 70}ms` } as React.CSSProperties}>
              <span aria-hidden="true" className="font-display text-4xl font-black text-ink/15">{String(i + 1).padStart(2, "0")}</span>
              <p className="mt-6 font-bold tracking-[0.08em]">{f}</p>
            </li>
          ))}
        </ol>
      </Chapter>

      <Chapter id="renewal" no="04" en="Renewal" ja="リニューアル事業 — 今ある建物に、新しい寿命を。">
        <div className="grid gap-12 lg:grid-cols-12">
          <p data-reveal className="reveal text-[0.95rem] leading-[2.2] text-ink/80 lg:col-span-6">
            耐震改修、設備更新、用途変更、長寿命化。既存の建物を診断し、壊さずに価値を高める提案を行います。使いながらの工事にも、安全と品質を最優先に対応します。
          </p>
          <ul className="grid grid-cols-2 gap-4 lg:col-span-5 lg:col-start-8">
            {["耐震診断・耐震改修", "外装・屋上改修", "設備の更新", "用途変更・コンバージョン"].map((t) => (
              <li key={t} data-reveal className="reveal border border-line p-5 text-sm font-bold tracking-[0.06em]">
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-16">
          <ArrowLink href="/contact?type=consultation#form" accent>
            工事・事業のご相談
          </ArrowLink>
        </div>
      </Chapter>
    </SubPage>
  );
}
