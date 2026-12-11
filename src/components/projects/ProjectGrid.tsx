"use client";

import Image from "next/image";
import Link from "next/link";
import { categoryLabel, type Project, type ProjectCategory } from "@/data/projects";
import { useHash } from "@/components/ui/useHash";

const filters: { key: "" | ProjectCategory; label: string; en: string }[] = [
  { key: "", label: "すべて", en: "ALL" },
  { key: "architecture", label: "建築", en: "ARCHITECTURE" },
  { key: "civil", label: "土木", en: "CIVIL" },
];

/**
 * 施工実績一覧（区分フィルター付き）。
 * フィルター状態はURLハッシュ（#architecture / #civil）で持ち、共有・戻る操作に対応。
 * 非表示は hidden 属性で切り替え、スクロール演出の監視対象から外れないようにする。
 */
export function ProjectGrid({ projects }: { projects: Project[] }) {
  const hash = useHash();
  const active = filters.some((f) => f.key === hash) ? (hash as "" | ProjectCategory) : "";
  const count = projects.filter((p) => !active || p.category === active).length;

  return (
    <>
      <div className="flex flex-col gap-6 border-b border-line pb-6 md:flex-row md:items-end md:justify-between">
        <ul className="flex flex-wrap gap-2" aria-label="区分で絞り込む">
          {filters.map((f) => {
            const on = f.key === active;
            return (
              <li key={f.en}>
                <a
                  href={f.key ? `#${f.key}` : "#all"}
                  aria-current={on ? "true" : undefined}
                  className={`inline-flex items-center gap-3 border px-5 py-2.5 text-sm transition-colors ${
                    on ? "border-ink bg-ink text-white" : "border-ink/20 hover:border-ink"
                  }`}
                >
                  <span className="font-display text-[0.7rem] font-bold tracking-[0.16em]">{f.en}</span>
                  {f.label}
                </a>
              </li>
            );
          })}
        </ul>
        <p className="text-sm text-stone" aria-live="polite">
          <span className="font-display text-2xl font-black text-ink">{count}</span> 件
        </p>
      </div>

      <ul className="mt-14 grid gap-x-6 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => {
          const cat = categoryLabel[p.category];
          return (
            <li key={p.slug} hidden={!!active && p.category !== active} className={i % 3 === 1 ? "lg:mt-20" : ""}>
              <Link href={`/projects/${p.slug}`} className="group block">
                <div data-reveal className="relative aspect-[4/5] overflow-hidden bg-mist">
                  <Image
                    src={p.image}
                    alt={p.alt}
                    fill
                    sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                    className="zoom-media object-cover transition-transform duration-[1.6s] group-hover:scale-[1.04]"
                  />
                </div>
                <p className="eyebrow mt-5 text-stone">
                  {cat.en} ／ {cat.ja}・{p.type}
                </p>
                <h2 className="mt-3 text-lg font-bold tracking-[0.06em] transition-colors group-hover:text-accent">{p.name}</h2>
                <p className="mt-1 flex justify-between text-xs text-ink/70">
                  <span>{p.location}</span>
                  <span className="font-display font-bold text-ink">{p.completed}</span>
                </p>
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
