import Image from "next/image";
import { absoluteUrl } from "@/lib/site";
import Link from "next/link";
import type { ReactNode } from "react";
import { RevealObserver } from "./RevealObserver";
import { Ja, RiseLines } from "./primitives";

export type Crumb = { label: string; href?: string };

/**
 * 下層ページ共通の枠：ページヒーロー＋パンくず＋（任意）ページ内ナビ。
 * RevealObserver をページ内容と同じ境界に置くため、ここで描画する。
 */
export function SubPage({
  en,
  ja,
  lead,
  image,
  crumbs,
  anchors,
  children,
}: {
  en: ReactNode[];
  ja: string;
  lead?: string;
  image?: string;
  crumbs: Crumb[];
  anchors?: { label: string; href: string }[];
  children: ReactNode;
}) {
  const all: Crumb[] = [{ label: "TOP", href: "/" }, ...crumbs];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      ...(c.href ? { item: absoluteUrl(c.href) } : {}),
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="intro relative overflow-hidden bg-navy-deep text-white">
        {image && (
          <div className="absolute inset-0">
            <Image src={image} alt="" fill priority sizes="100vw" className="hero-drift object-cover opacity-45" />
            <div className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/70 to-navy-deep/20" />
          </div>
        )}
        <div className="container-x relative flex min-h-[62svh] flex-col justify-end pb-14 pt-36 lg:min-h-[70svh] lg:pb-20">
          <p className="eyebrow text-white/60">{ja}</p>
          <h1 className="mt-8">
            <RiseLines
              as="span"
              lines={en}
              className="font-display block text-[clamp(2.6rem,11vw,11rem)] font-black uppercase"
            />
            <span className="sr-only">（{ja}）</span>
          </h1>
          {lead && (
            <p data-reveal className="reveal mt-10 max-w-xl text-sm leading-[2.1] text-white/75 md:text-base">
              {lead}
            </p>
          )}
        </div>
      </section>

      <div className="border-b border-line bg-paper">
        <div className="container-x flex flex-col gap-4 py-5 md:flex-row md:items-center md:justify-between">
          <nav aria-label="パンくずリスト">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-stone">
              {all.map((c, i) => (
                <li key={c.label} className="flex items-center gap-2">
                  {i > 0 && <span aria-hidden>/</span>}
                  {c.href && i < all.length - 1 ? (
                    <Link href={c.href} className="hover:text-ink">
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-ink">
                      {c.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          {anchors && (
            <nav aria-label="ページ内リンク">
              <ul className="flex flex-wrap gap-x-6 gap-y-2">
                {anchors.map((a) => (
                  <li key={a.href}>
                    <a href={a.href} className="text-xs font-medium tracking-wider text-ink/70 hover:text-accent">
                      {a.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      </div>

      {children}
      <RevealObserver />
    </>
  );
}

/** 下層ページの章見出し（番号＋英字＋和文） */
export function Chapter({
  id,
  no,
  en,
  ja,
  tone = "light",
  children,
  className = "",
}: {
  id: string;
  no: string;
  en: string;
  ja: string;
  tone?: "light" | "mist" | "dark";
  children: ReactNode;
  className?: string;
}) {
  const bg = tone === "dark" ? "bg-navy text-white" : tone === "mist" ? "bg-mist" : "bg-paper";
  const sub = tone === "dark" ? "text-white/60" : "text-stone";
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`scroll-mt-24 py-[clamp(5rem,10vw,9rem)] ${bg} ${className}`}>
      <div className="container-x">
        <div className="grid gap-6 lg:grid-cols-12">
          <p data-reveal className={`reveal eyebrow lg:col-span-3 ${sub}`}>
            <span className={tone === "dark" ? "text-white" : "text-ink"}>{no}</span>
            <span className="mx-3">—</span>
            {en}
          </p>
          <h2 id={`${id}-title`} data-reveal className="reveal text-[clamp(1.6rem,3.4vw,2.8rem)] font-bold leading-snug tracking-[0.08em] lg:col-span-9">
            <Ja>{ja}</Ja>
          </h2>
        </div>
        <div className="mt-12 lg:mt-16">{children}</div>
      </div>
    </section>
  );
}

/** 定義リスト型の表（会社概要・募集要項・工事概要で共用） */
export function SpecTable({ rows, tone = "light" }: { rows: { label: string; value: ReactNode }[]; tone?: "light" | "dark" }) {
  const line = tone === "dark" ? "border-white/15" : "border-line";
  return (
    <dl className={`border-t ${line}`}>
      {rows.map((r) => (
        <div key={r.label} className={`grid gap-2 border-b ${line} py-5 sm:grid-cols-[12rem_1fr] sm:gap-8`}>
          <dt className={`text-sm font-bold tracking-[0.08em] ${tone === "dark" ? "text-white/70" : "text-ink/70"}`}>{r.label}</dt>
          <dd className="text-sm leading-relaxed">{r.value}</dd>
        </div>
      ))}
    </dl>
  );
}
