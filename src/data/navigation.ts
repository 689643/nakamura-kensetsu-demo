/**
 * サイトマップ / ナビゲーション
 * 下層の小項目は、各ページ内のセクション（アンカー）として実装しています。
 * 将来ページを分割する場合は `href` を差し替えるだけで済みます。
 */
export type NavChild = { labelJa: string; href: string };

export type NavItem = {
  label: string;
  labelJa: string;
  href: string;
  children?: NavChild[];
};

export const navigation: NavItem[] = [
  {
    label: "ABOUT",
    labelJa: "企業情報",
    href: "/about",
    children: [
      { labelJa: "企業理念", href: "/about#philosophy" },
      { labelJa: "代表メッセージ", href: "/about#message" },
      { labelJa: "会社概要", href: "/about#profile" },
      { labelJa: "沿革", href: "/about#history" },
      { labelJa: "経営方針", href: "/about#policy" },
    ],
  },
  {
    label: "BUSINESS",
    labelJa: "事業紹介",
    href: "/business",
    children: [
      { labelJa: "建築事業", href: "/business#architecture" },
      { labelJa: "土木事業", href: "/business#civil" },
      { labelJa: "施工・管理", href: "/business#management" },
      { labelJa: "リニューアル事業", href: "/business#renewal" },
    ],
  },
  {
    label: "PROJECTS",
    labelJa: "施工実績",
    href: "/projects",
    children: [
      { labelJa: "施工実績一覧", href: "/projects" },
      { labelJa: "建築実績", href: "/projects#architecture" },
      { labelJa: "土木実績", href: "/projects#civil" },
    ],
  },
  {
    label: "TECHNOLOGY",
    labelJa: "技術・品質",
    href: "/technology",
    children: [
      { labelJa: "技術力", href: "/technology#engineering" },
      { labelJa: "品質管理", href: "/technology#quality" },
      { labelJa: "安全管理", href: "/technology#safety" },
      { labelJa: "技術開発", href: "/technology#rd" },
      { labelJa: "DXへの取り組み", href: "/technology#dx" },
    ],
  },
  {
    label: "SUSTAINABILITY",
    labelJa: "サステナビリティ",
    href: "/sustainability",
    children: [
      { labelJa: "環境への取り組み", href: "/sustainability#environment" },
      { labelJa: "地域社会への貢献", href: "/sustainability#community" },
      { labelJa: "持続可能な建設", href: "/sustainability#construction" },
    ],
  },
  {
    label: "NEWS",
    labelJa: "お知らせ",
    href: "/news",
    children: [
      { labelJa: "お知らせ", href: "/news#notice" },
      { labelJa: "プレスリリース", href: "/news#press" },
      { labelJa: "新着情報", href: "/news" },
    ],
  },
  {
    label: "RECRUIT",
    labelJa: "採用情報",
    href: "/recruit",
    children: [
      { labelJa: "代表メッセージ", href: "/recruit#message" },
      { labelJa: "社員紹介", href: "/recruit#people" },
      { labelJa: "働く環境", href: "/recruit#environment" },
      { labelJa: "募集要項", href: "/recruit#jobs" },
    ],
  },
];

export const contactNav: NavItem = {
  label: "CONTACT",
  labelJa: "お問い合わせ",
  href: "/contact",
  children: [
    { labelJa: "お問い合わせ", href: "/contact#form" },
    { labelJa: "工事・事業に関するご相談", href: "/contact?type=consultation#form" },
  ],
};
