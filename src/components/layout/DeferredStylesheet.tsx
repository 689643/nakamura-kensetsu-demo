"use client";

import { useEffect } from "react";

/**
 * スタイルシートを初回描画のあとに読み込む（レンダリングをブロックしない）。
 * 和文 Web フォントの CSS に使用。読み込み前はシステムフォントで表示され、取得後に置き換わる。
 */
export function DeferredStylesheet({ href }: { href: string }) {
  useEffect(() => {
    if (document.querySelector(`link[rel="stylesheet"][href="${href}"]`)) return;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = href;
    document.head.appendChild(link);
  }, [href]);
  return null;
}
