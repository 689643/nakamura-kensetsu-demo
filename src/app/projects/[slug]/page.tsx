import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categoryLabel, getProject, projects } from "@/data/projects";
import { RevealObserver } from "@/components/ui/RevealObserver";
import { SpecTable } from "@/components/ui/SubPage";
import { Arrow, ArrowLink, RiseLines } from "@/components/ui/primitives";
import { ogBase } from "@/lib/site";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: `${p.name}｜施工実績`,
    description: `${p.summary}（架空の施工実績です）`,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { ...ogBase, images: [p.image] },
  };
}

export default async function ProjectDetailPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const index = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(index + 1) % projects.length];
  const cat = categoryLabel[p.category];

  return (
    <>
      <section className="intro relative flex min-h-[92svh] items-end overflow-hidden bg-navy-deep text-white">
        <Image src={p.image} alt={p.alt} fill priority sizes="100vw" className="hero-drift object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/30 to-navy-deep/40" />
        <div className="container-x relative pb-14 pt-40 lg:pb-20">
          <nav aria-label="パンくずリスト" className="text-xs text-white/60">
            <Link href="/" className="hover:text-white">TOP</Link>
            <span className="mx-2">/</span>
            <Link href="/projects" className="hover:text-white">施工実績</Link>
            <span className="mx-2">/</span>
            <span aria-current="page" className="text-white">{p.name}</span>
          </nav>
          <p className="eyebrow mt-10 text-white/70">
            {cat.en} ／ {cat.ja}・{p.type}
          </p>
          <h1 className="mt-6">
            <RiseLines
              as="span"
              lines={[p.nameEn]}
              className="font-display block text-[clamp(1.9rem,7vw,7rem)] font-black uppercase [overflow-wrap:anywhere]"
            />
            <span className="mt-6 block text-[clamp(1.3rem,2.4vw,2rem)] font-bold tracking-[0.1em]">{p.name}</span>
          </h1>
        </div>
      </section>

      <section className="bg-paper py-[clamp(5rem,10vw,9rem)]">
        <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <p data-reveal className="reveal text-[clamp(1.2rem,2vw,1.6rem)] font-bold leading-[1.9] tracking-[0.04em]">
              {p.summary}
            </p>
            <ul className="mt-14 space-y-10">
              {p.points.map((pt, i) => (
                <li key={pt.title} data-reveal className="reveal grid grid-cols-[3.5rem_1fr] gap-4">
                  <span className="font-display text-3xl font-black text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h2 className="text-lg font-bold tracking-[0.08em]">{pt.title}</h2>
                    <p className="mt-2 text-sm leading-[2.1] text-ink/75">{pt.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <aside className="lg:col-span-5 lg:col-start-8">
            <h2 className="eyebrow text-stone">Project Data</h2>
            <div className="mt-6">
              <SpecTable
                rows={[
                  { label: "プロジェクト名", value: p.name },
                  { label: "区分", value: `${cat.ja}（${p.type}）` },
                  { label: "所在地", value: p.location },
                  { label: "竣工", value: p.completed },
                  ...p.spec,
                ]}
              />
            </div>
            <p className="mt-6 text-[0.7rem] text-stone">※ 本実績は架空のものです。写真はイメージです。</p>
          </aside>
        </div>
      </section>

      <section className="border-t border-line bg-paper">
        <div className="container-x flex flex-col gap-10 py-14 md:flex-row md:items-center md:justify-between">
          <ArrowLink href="/projects">施工実績一覧へ</ArrowLink>
          <Link href={`/projects/${next.slug}`} className="group flex items-center gap-6 text-right">
            <span>
              <span className="eyebrow block text-stone">Next Project</span>
              <span className="mt-2 block text-lg font-bold tracking-[0.06em] group-hover:text-accent">{next.name}</span>
            </span>
            <Arrow className="h-4 w-12 transition-transform duration-500 group-hover:translate-x-2" />
          </Link>
        </div>
      </section>
      <RevealObserver />
    </>
  );
}
