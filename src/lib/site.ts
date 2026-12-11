/**
 * サイトの公開 URL とインデックス可否。
 * - NEXT_PUBLIC_SITE_URL を設定すればその URL を使用
 * - 未設定で Vercel にデプロイした場合は本番ドメイン（VERCEL_PROJECT_PRODUCTION_URL）を使用
 * - どちらもなければローカル開発用 URL
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");

/**
 * 検索エンジンへの登録を許可するか。
 * 架空企業の DEMO サイトのため既定では許可しない（実在の同名企業との混同を避ける）。
 * 実運用に切り替える場合のみ NEXT_PUBLIC_ALLOW_INDEXING=true を設定する。
 */
export const allowIndexing = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";

export const absoluteUrl = (path = "/") => `${siteUrl}${path === "/" ? "" : path}`;

/** ページ側で openGraph を上書きするときに引き継ぐ共通値（openGraph は浅いマージのため） */
export const ogBase = {
  type: "website" as const,
  locale: "ja_JP",
  siteName: "中村建設株式会社（DEMO）",
  images: ["/images/hero.jpg"],
};
