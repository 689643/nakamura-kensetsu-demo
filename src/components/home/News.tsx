import Link from "next/link";
import { formatDate, news } from "@/data/news";
import { Arrow, ArrowLink, SectionLabel } from "@/components/ui/primitives";

export function News() {
  return (
    <section id="news" aria-labelledby="news-title" className="border-t border-line bg-paper py-[clamp(5rem,10vw,9rem)]">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <SectionLabel index="07">News</SectionLabel>
          <h2 id="news-title" className="font-display mt-10 text-[clamp(3rem,6vw,5.5rem)] font-black uppercase">
            News
          </h2>
          <p className="mt-3 text-sm text-stone">お知らせ・プレスリリース</p>
          <div className="mt-10 hidden lg:block">
            <ArrowLink href="/news">一覧を見る</ArrowLink>
          </div>
        </div>

        <ul className="lg:col-span-8">
          {news.map((n) => (
            <li key={n.id} data-reveal className="reveal border-t border-line last:border-b">
              <Link
                href={`/news/${n.id}`}
                className="group grid grid-cols-[auto_1fr] items-center gap-x-6 gap-y-2 py-7 transition-[padding] duration-500 hover:pl-3 md:grid-cols-[7rem_9rem_1fr_auto]"
              >
                <time dateTime={n.date} className="font-display text-sm font-bold tracking-[0.06em]">
                  {formatDate(n.date)}
                </time>
                <span className="justify-self-start border border-ink/20 px-2.5 py-0.5 text-[0.7rem] text-ink/70">{n.category}</span>
                <span className="col-span-2 text-[0.95rem] leading-relaxed transition-colors group-hover:text-accent md:col-span-1">
                  {n.title}
                </span>
                <Arrow className="hidden text-ink/40 transition-transform duration-500 group-hover:translate-x-1.5 group-hover:text-accent md:block" />
              </Link>
            </li>
          ))}
        </ul>
        <div className="lg:hidden">
          <ArrowLink href="/news">一覧を見る</ArrowLink>
        </div>
      </div>
    </section>
  );
}
