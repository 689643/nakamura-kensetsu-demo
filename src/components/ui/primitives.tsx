import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

/** セクション見出し左上の番号＋ラベル（例：02 — BRAND MESSAGE） */
export function SectionLabel({
  index,
  children,
  tone = "dark",
}: {
  index: string;
  children: ReactNode;
  tone?: "dark" | "light";
}) {
  return (
    <p
      data-reveal
      className={`reveal eyebrow flex items-center gap-4 ${tone === "light" ? "text-white/70" : "text-stone"}`}
    >
      <span className={tone === "light" ? "text-white" : "text-ink"}>{index}</span>
      <span aria-hidden className={`h-px w-10 ${tone === "light" ? "bg-white/40" : "bg-ink/30"}`} />
      {children}
    </p>
  );
}

/** 1行ずつマスクからせり上がる大見出し */
export function RiseLines({
  lines,
  className = "",
  as: Tag = "h2",
  baseDelay = 0,
}: {
  lines: ReactNode[];
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  baseDelay?: number;
}) {
  return (
    <Tag data-reveal className={className}>
      {lines.map((line, i) => (
        <span key={i} className="rise">
          <span style={{ "--delay": `${baseDelay + i * 110}ms` } as CSSProperties}>
            {line}
            {/* 行間の区切り（読み上げ・コピー時に単語が連結しないように） */}
            {i < lines.length - 1 && " "}
          </span>
        </span>
      ))}
    </Tag>
  );
}

/** 矢印付きリンク（主要導線のみアクセントカラー） */
export function ArrowLink({
  href,
  children,
  tone = "dark",
  accent = false,
}: {
  href: string;
  children: ReactNode;
  tone?: "dark" | "light";
  accent?: boolean;
}) {
  const color = accent
    ? "bg-accent text-white border-accent hover:bg-transparent hover:text-accent"
    : tone === "light"
      ? "border-white/40 text-white hover:bg-white hover:text-ink"
      : "border-ink/25 text-ink hover:bg-ink hover:text-white";
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-6 border px-7 py-4 text-sm font-medium tracking-wider transition-colors duration-300 ${color}`}
    >
      <span>{children}</span>
      <Arrow className="transition-transform duration-500 ease-out group-hover:translate-x-1.5" />
    </Link>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden width="22" height="10" viewBox="0 0 22 10" fill="none" className={className}>
      <path d="M0 5h20M16 1l4 4-4 4" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

/**
 * 等高線モチーフ — 信州の山並みを抽象化したブランドグラフィック。
 * 純SVGで描画し、画像ファイルを増やさない。
 */
export function Contours({ className = "", stroke = "currentColor" }: { className?: string; stroke?: string }) {
  const rings = Array.from({ length: 14 }, (_, i) => i);
  return (
    <svg aria-hidden viewBox="0 0 800 800" fill="none" className={className} preserveAspectRatio="xMidYMid slice">
      {rings.map((i) => {
        const s = 1 - i * 0.065;
        return (
          <path
            key={i}
            transform={`translate(${400 - 400 * s + i * 6} ${400 - 400 * s - i * 4}) scale(${s})`}
            d="M400 40c120 10 250 60 320 170s60 250-10 350-190 190-330 200S120 700 70 580 20 330 90 220 280 30 400 40Z"
            stroke={stroke}
            strokeWidth={1 / s}
            vectorEffect="non-scaling-stroke"
          />
        );
      })}
    </svg>
  );
}

/**
 * 日本語見出しを読点・句点・ダッシュの後で改行させる（ブラウザ差のない文節改行）。
 * 各区切りを inline-block にするため、区切りの途中では改行されにくくなる。
 */
export function Ja({ children }: { children: string }) {
  const parts = children.split(/(?<=[、。]|— )/);
  return (
    <>
      {parts.map((p, i) => (
        <span key={i} className="inline-block">
          {p}
        </span>
      ))}
    </>
  );
}
