"use client";

import { useEffect, useRef, useState } from "react";

const SRC = "/movies/nakamura-reel.mp4";
const POSTER = "/movies/nakamura-reel-poster.jpg";

/**
 * 縦型ブランドムービー（1080×1920・15秒・音声なし）をループ再生する。
 * - 画面内に入ったときだけ読み込み・再生し、画面外では停止（通信量・CPU を節約）
 * - prefers-reduced-motion: reduce の環境では自動再生せずポスター画像のみ表示
 * - 5秒以上動くコンテンツのため、一時停止／再生ボタンを用意（WCAG 2.2.2）
 */
export function BrandReel() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !userPaused.current && !reduce.matches) {
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  function toggle() {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      userPaused.current = false;
      v.play().catch(() => {});
    } else {
      userPaused.current = true;
      v.pause();
    }
  }

  return (
    <>
      <div className="relative aspect-[9/16] overflow-hidden bg-navy-deep">
        <video
          ref={videoRef}
          src={SRC}
          poster={POSTER}
          muted
          loop
          playsInline
          preload="none"
          aria-describedby="brand-reel-desc"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <p id="brand-reel-desc" className="sr-only">
          中村建設のブランドムービー（15秒・音声なし）。「BUILDING THE FUTURE. 未来を、建設する。」のメッセージに続き、
          建築事業・土木事業・施工実績を紹介します。
        </p>
      </div>
      <div className="mt-4 flex items-center justify-between gap-4">
        <p className="flex items-baseline gap-4 text-[0.7rem] tracking-[0.2em] text-stone">
          <span className="font-display font-bold text-ink">BRAND MOVIE</span>
          <span>15″ — DEMO</span>
        </p>
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "ブランドムービーを一時停止" : "ブランドムービーを再生"}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-ink/25 text-ink transition-colors hover:border-accent hover:bg-accent hover:text-ink"
        >
          {playing ? (
            <svg aria-hidden="true" viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="currentColor">
              <rect x="3" y="2" width="3.5" height="12" />
              <rect x="9.5" y="2" width="3.5" height="12" />
            </svg>
          ) : (
            <svg aria-hidden="true" viewBox="0 0 16 16" className="ml-0.5 h-3.5 w-3.5" fill="currentColor">
              <path d="M4 2l10 6-10 6z" />
            </svg>
          )}
        </button>
      </div>
    </>
  );
}
