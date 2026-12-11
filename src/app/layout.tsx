import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { DeferredStylesheet } from "@/components/layout/DeferredStylesheet";
import { company } from "@/data/company";
import { allowIndexing, ogBase, siteUrl } from "@/lib/site";

// 欧文フォント Archivo（SIL Open Font License）はビルド時のネットワーク取得を避けるため同梱（latin・可変ウェイト 500–900）。
const archivo = localFont({
  src: "./fonts/archivo-latin-var.woff2",
  variable: "--font-archivo",
  weight: "500 900",
  display: "swap",
});

// 和文フォント（Zen Kaku Gothic New）は日本語サブセットが数百ファイルに分かれており、
// next/font ではビルド時に全ファイルの取得が必要で失敗しやすいため、Google Fonts から実行時に読み込む。
// 描画をブロックしないよう初回描画後に読み込み（DeferredStylesheet）、ウェイトは 400/700 のみ。
// 適用は見出し（h1–h4）のみ。本文はシステムフォントで、読み込むフォントファイルを見出しの文字分に抑える。
const ZEN_FONT_CSS =
  "https://fonts.googleapis.com/css2?family=Zen+Kaku+Gothic+New:wght@400;700&display=swap";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  title: {
    default: `${company.nameJa}｜${company.tagline} 未来を、建設する。【DEMO】`,
    template: `%s｜${company.nameJa}【DEMO】`,
  },
  description:
    "長野県・信州を拠点に、建築と土木の技術で未来の都市・社会・暮らしを建設する総合建設会社「中村建設」のコーポレートサイト（※架空企業によるデモサイトです）。",
  robots: allowIndexing ? { index: true, follow: true } : { index: false, follow: false }, // DEMOのため既定では検索エンジンに登録しない
  openGraph: ogBase,
};

export const viewport: Viewport = {
  themeColor: "#0a1b30",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ja" className={`${archivo.variable} antialiased`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <noscript>
          <link rel="stylesheet" href={ZEN_FONT_CSS} />
          <style>{`.reveal,.rise>span,.zoom-media{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="min-h-dvh">
        <DeferredStylesheet href={ZEN_FONT_CSS} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-accent focus:px-4 focus:py-2 focus:text-ink"
        >
          本文へスキップ
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
