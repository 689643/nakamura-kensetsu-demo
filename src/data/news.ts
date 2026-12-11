/** お知らせ（DEMO・架空）。CMS移行時はこの型をスキーマとして利用します。 */
export type NewsCategory = "お知らせ" | "プレスリリース" | "施工実績" | "採用";

export type NewsItem = {
  id: string;
  date: string; // ISO yyyy-mm-dd
  category: NewsCategory;
  title: string;
  body: string[];
};

export const newsCategories: { key: NewsCategory; anchor: string }[] = [
  { key: "お知らせ", anchor: "notice" },
  { key: "プレスリリース", anchor: "press" },
  { key: "施工実績", anchor: "works" },
  { key: "採用", anchor: "recruit" },
];

export const news: NewsItem[] = [
  {
    id: "2026-12-01-holiday",
    date: "2026-12-01",
    category: "お知らせ",
    title: "年末年始休業のお知らせ（DEMO）",
    body: [
      "誠に勝手ながら、2026年12月28日（月）から2027年1月4日（月）まで、年末年始休業とさせていただきます。",
      "休業期間中にいただいたお問い合わせは、1月5日（火）以降、順次対応いたします。※本記事はデモ用の架空のお知らせです。",
    ],
  },
  {
    id: "2026-11-18-bim-cim",
    date: "2026-11-18",
    category: "プレスリリース",
    title: "全現場へのBIM/CIM標準導入を完了しました（DEMO）",
    body: [
      "中村建設株式会社は、施工中のすべての建築・土木現場において、BIM/CIMによる3次元データの活用を標準化しました。",
      "設計から施工、維持管理までを一つのデータでつなぐことで、手戻りの削減と品質の見える化を進めます。※本記事はデモ用の架空のプレスリリースです。",
    ],
  },
  {
    id: "2026-10-07-innovation-center",
    date: "2026-10-07",
    category: "施工実績",
    title: "「信州イノベーションセンター」の施工実績を公開しました（DEMO）",
    body: [
      "研究・オフィス施設「信州イノベーションセンター」の施工実績を公開しました。幾何学的なファサードと、自然光を取り込む大空間が特徴です。",
      "詳しくは施工実績ページをご覧ください。※本記事はデモ用の架空の記事です。",
    ],
  },
  {
    id: "2026-09-12-recruit-2028",
    date: "2026-09-12",
    category: "採用",
    title: "2028年度 新卒採用エントリーの受付を開始しました（DEMO）",
    body: [
      "2028年度新卒採用（施工管理職・設計職）のエントリー受付を開始しました。現場見学会も随時開催しています。",
      "募集要項は採用情報ページをご覧ください。※本記事はデモ用の架空の記事です。",
    ],
  },
  {
    id: "2026-07-21-disaster-drill",
    date: "2026-07-21",
    category: "お知らせ",
    title: "地域合同の災害対応訓練に参加しました（DEMO）",
    body: [
      "松本市内で行われた地域合同の災害対応訓練に、重機オペレーターを含む社員18名が参加しました。",
      "道路啓開や仮設橋の設置手順を関係機関と確認しました。※本記事はデモ用の架空の記事です。",
    ],
  },
  {
    id: "2026-05-30-co2",
    date: "2026-05-30",
    category: "プレスリリース",
    title: "2030年に向けたCO₂排出量削減目標を策定しました（DEMO）",
    body: [
      "当社は、2030年までに事業活動に伴うCO₂排出量を2020年比で30%削減する目標を策定しました。",
      "低炭素型コンクリートの採用拡大や、建設機械の電動化を段階的に進めます。※本記事はデモ用の架空のプレスリリースです。",
    ],
  },
];

export function formatDate(iso: string) {
  return iso.replaceAll("-", ".");
}

export function getNews(id: string) {
  return news.find((n) => n.id === id);
}
