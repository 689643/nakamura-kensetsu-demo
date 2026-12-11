import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate, getNews, news } from "@/data/news";
import { ArrowLink } from "@/components/ui/primitives";
import { ogBase } from "@/lib/site";

export function generateStaticParams() {
  return news.map((n) => ({ id: n.id }));
}

export async function generateMetadata({ params }: PageProps<"/news/[id]">): Promise<Metadata> {
  const { id } = await params;
  const n = getNews(id);
  if (!n) return {};
  return {
    title: `${n.title}｜お知らせ`,
    description: n.body[0],
    alternates: { canonical: `/news/${n.id}` },
    openGraph: { ...ogBase, type: "article", publishedTime: n.date },
  };
}

export default async function NewsDetailPage({ params }: PageProps<"/news/[id]">) {
  const { id } = await params;
  const n = getNews(id);
  if (!n) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: n.title,
    datePublished: n.date,
    publisher: { "@type": "Organization", name: "中村建設株式会社（DEMO）" },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article>
        <header className="bg-navy-deep pb-16 pt-36 text-white lg:pb-20 lg:pt-44">
          <div className="container-x max-w-[1000px]">
            <nav aria-label="パンくずリスト" className="text-xs text-white/60">
              <Link href="/" className="hover:text-white">TOP</Link>
              <span className="mx-2">/</span>
              <Link href="/news" className="hover:text-white">お知らせ</Link>
            </nav>
            <p className="mt-10 flex items-center gap-4">
              <time dateTime={n.date} className="font-display text-sm font-bold tracking-[0.08em]">
                {formatDate(n.date)}
              </time>
              <span className="border border-white/30 px-2.5 py-0.5 text-[0.7rem] text-white/80">{n.category}</span>
            </p>
            <h1 className="mt-6 text-[clamp(1.6rem,3.6vw,2.8rem)] font-bold leading-snug tracking-[0.06em]">{n.title}</h1>
          </div>
        </header>
        <div className="bg-paper py-[clamp(4rem,8vw,7rem)]">
          <div className="container-x max-w-[1000px] space-y-6">
            {n.body.map((p) => (
              <p key={p.slice(0, 16)} className="text-[0.95rem] leading-[2.2] text-ink/85">
                {p}
              </p>
            ))}
            <div className="border-t border-line pt-12">
              <ArrowLink href="/news">お知らせ一覧へ</ArrowLink>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
