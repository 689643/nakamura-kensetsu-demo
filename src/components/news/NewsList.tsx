"use client";

import Link from "next/link";
import { formatDate, newsCategories, type NewsItem } from "@/data/news";
import { Arrow } from "@/components/ui/primitives";
import { useHash } from "@/components/ui/useHash";

/** お知らせ一覧（カテゴリーはURLハッシュで絞り込み：#notice / #press / #works / #recruit） */
export function NewsList({ items }: { items: NewsItem[] }) {
  const hash = useHash();
  const active = newsCategories.find((c) => c.anchor === hash)?.key;

  return (
    <>
      <ul className="flex flex-wrap gap-2 border-b border-line pb-6" aria-label="カテゴリーで絞り込む">
        {[{ key: undefined, anchor: "all", label: "すべて" }, ...newsCategories.map((c) => ({ ...c, label: c.key }))].map((c) => {
          const on = c.key === active;
          return (
            <li key={c.anchor}>
              <a
                href={`#${c.anchor}`}
                aria-current={on ? "true" : undefined}
                className={`inline-flex border px-5 py-2.5 text-sm transition-colors ${
                  on ? "border-ink bg-ink text-white" : "border-ink/20 hover:border-ink"
                }`}
              >
                {c.label}
              </a>
            </li>
          );
        })}
      </ul>

      <ul className="mt-4">
        {items.map((n) => (
          <li key={n.id} hidden={!!active && n.category !== active} className="border-b border-line">
            <Link
              href={`/news/${n.id}`}
              className="group grid grid-cols-[auto_1fr] items-center gap-x-6 gap-y-2 py-8 transition-[padding] duration-500 hover:pl-3 md:grid-cols-[7rem_9rem_1fr_auto]"
            >
              <time dateTime={n.date} className="font-display text-sm font-bold tracking-[0.06em]">
                {formatDate(n.date)}
              </time>
              <span className="justify-self-start border border-ink/20 px-2.5 py-0.5 text-[0.7rem] text-ink/70">{n.category}</span>
              <span className="col-span-2 leading-relaxed transition-colors group-hover:text-accent md:col-span-1">{n.title}</span>
              <Arrow className="hidden text-ink/40 transition-transform duration-500 group-hover:translate-x-1.5 group-hover:text-accent md:block" />
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
