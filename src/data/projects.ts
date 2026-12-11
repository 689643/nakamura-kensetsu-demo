/**
 * 施工実績（DEMO・すべて架空）
 * 写真はイメージです（Unsplash License の素材を使用）。実在の建築物・工事とは関係ありません。
 * CMS移行時はこの型をスキーマとして利用します。
 */
export type ProjectCategory = "architecture" | "civil";

export type Project = {
  slug: string;
  name: string;
  nameEn: string;
  category: ProjectCategory;
  type: string;
  location: string;
  completed: string; // yyyy.mm
  image: string;
  alt: string;
  summary: string;
  points: { title: string; body: string }[];
  spec: { label: string; value: string }[];
};

export const categoryLabel: Record<ProjectCategory, { ja: string; en: string }> = {
  architecture: { ja: "建築", en: "ARCHITECTURE" },
  civil: { ja: "土木", en: "CIVIL ENGINEERING" },
};

export const projects: Project[] = [
  {
    slug: "shinshu-innovation-center",
    name: "信州イノベーションセンター",
    nameEn: "SHINSHU INNOVATION CENTER",
    category: "architecture",
    type: "研究・オフィス施設",
    location: "長野県松本市",
    completed: "2025.09",
    image: "/images/project-01.jpg",
    alt: "幾何学的な白いファサードを持つ研究施設の外観（イメージ）",
    summary:
      "地域の大学と企業が共同で利用する研究拠点。角度の異なるパネルを組み合わせたファサードが、時間とともに表情を変える光と影をつくり出します。",
    points: [
      { title: "複雑な外装を3Dデータで管理", body: "形状の異なる約2,400枚の外装パネルをBIMで一枚ずつ管理し、製作から取付までの誤差を抑えました。" },
      { title: "自然光を取り込む大空間", body: "最大スパン24mの無柱空間を鉄骨トラスで実現。日中は照明を最小限に抑えられる計画です。" },
    ],
    spec: [
      { label: "用途", value: "研究所・事務所" },
      { label: "構造・規模", value: "S造 地上5階" },
      { label: "延床面積", value: "約12,800㎡" },
      { label: "工期", value: "2023.10 – 2025.09" },
    ],
  },
  {
    slug: "kogen-ohashi",
    name: "高原大橋 下部工工事",
    nameEn: "KOGEN BRIDGE SUBSTRUCTURE",
    category: "civil",
    type: "橋梁・橋脚",
    location: "長野県大町市",
    completed: "2024.11",
    image: "/images/project-02.jpg",
    alt: "橋脚の鉄筋を組み上げる技術者たち（イメージ）",
    summary:
      "山岳地帯の谷を渡る道路橋の橋脚・橋台を施工。冬季の厳しい寒さと急峻な地形のなか、品質と安全を両立させました。",
    points: [
      { title: "寒中コンクリートの品質管理", body: "温度センサーで打設後のコンクリート温度を遠隔監視し、養生方法をリアルタイムで調整しました。" },
      { title: "急斜面での安全な足場計画", body: "3次元モデルで足場と重機の配置を事前に検証し、高所作業のリスクを低減しました。" },
    ],
    spec: [
      { label: "工種", value: "橋脚 4基・橋台 2基" },
      { label: "最大橋脚高", value: "約42m" },
      { label: "工期", value: "2022.06 – 2024.11" },
    ],
  },
  {
    slug: "suwa-lakeside-hotel",
    name: "諏訪湖畔ウェルネスホテル",
    nameEn: "SUWA LAKESIDE WELLNESS HOTEL",
    category: "architecture",
    type: "宿泊施設",
    location: "長野県諏訪市",
    completed: "2024.04",
    image: "/images/project-03.jpg",
    alt: "水辺に佇む低層ホテルの外観（イメージ）",
    summary:
      "既存の樹木を残し、その間を縫うように客室棟を配置した低層のリゾートホテル。地場の木材を内外装に用いています。",
    points: [
      { title: "既存樹木を守る施工計画", body: "根の位置を事前に調査し、基礎形状と重機ルートを調整。敷地内の樹木の9割以上を保存しました。" },
      { title: "県産材の積極活用", body: "外壁・天井に県産カラマツを使用。地域の林業との連携にも取り組みました。" },
    ],
    spec: [
      { label: "用途", value: "ホテル（42室）" },
      { label: "構造・規模", value: "RC造一部木造 地上2階" },
      { label: "延床面積", value: "約4,600㎡" },
      { label: "工期", value: "2022.09 – 2024.04" },
    ],
  },
  {
    slug: "highland-road",
    name: "高原バイパス 道路改良工事",
    nameEn: "HIGHLAND BYPASS ROADWORKS",
    category: "civil",
    type: "道路・造成",
    location: "長野県塩尻市",
    completed: "2023.06",
    image: "/images/project-04.jpg",
    alt: "重機が稼働する大規模な造成現場（イメージ）",
    summary:
      "渋滞緩和と災害時の代替路確保を目的とした道路改良工事。大規模な切土・盛土をICT施工で効率化しました。",
    points: [
      { title: "ICT建機による土工", body: "3次元設計データを搭載したマシンコントロール建機で、丁張り作業を大幅に削減しました。" },
      { title: "ドローンによる出来形管理", body: "週次のドローン測量で土量を把握し、工程の遅れを早期に発見・対応しました。" },
    ],
    spec: [
      { label: "工種", value: "道路土工・排水構造物・舗装" },
      { label: "施工延長", value: "約2.3km" },
      { label: "工期", value: "2021.10 – 2023.06" },
    ],
  },
  {
    slug: "matsumoto-kids-museum",
    name: "まつもと こども未来館",
    nameEn: "MATSUMOTO FUTURE KIDS MUSEUM",
    category: "architecture",
    type: "文化施設",
    location: "長野県松本市",
    completed: "2023.10",
    image: "/images/project-05.jpg",
    alt: "曲面の屋根を持つ文化施設の外観（イメージ）",
    summary:
      "子どもたちが科学と芸術に触れる体験型の文化施設。うねるような曲面の外装が、まちの新しいランドマークになっています。",
    points: [
      { title: "曲面外装の精度確保", body: "曲率の異なるアルミパネルを3Dスキャンで検証しながら取り付け、なめらかな曲面を実現しました。" },
      { title: "子ども目線の安全設計", body: "手すり高さや角の処理など、細部まで利用者目線で施工時に再確認を行いました。" },
    ],
    spec: [
      { label: "用途", value: "展示施設・ワークショップ室" },
      { label: "構造・規模", value: "S造一部RC造 地上3階" },
      { label: "延床面積", value: "約6,200㎡" },
      { label: "工期", value: "2021.12 – 2023.10" },
    ],
  },
  {
    slug: "alps-erosion-control",
    name: "北アルプス 砂防施設整備工事",
    nameEn: "NORTH ALPS EROSION CONTROL",
    category: "civil",
    type: "砂防・治山",
    location: "長野県北安曇郡",
    completed: "2022.12",
    image: "/images/project-06.jpg",
    alt: "雪をいただく山々と森林が広がる山岳地帯（イメージ）",
    summary:
      "土石流から下流の集落を守る砂防堰堤を整備。標高1,200mを超える山岳地での施工となりました。",
    points: [
      { title: "限られた施工期間での工程管理", body: "積雪期を避けた約7か月の施工期間に合わせ、資材搬入から打設までを綿密に計画しました。" },
      { title: "周辺環境への配慮", body: "濁水処理設備を設置し、渓流の水質を常時モニタリングしながら施工しました。" },
    ],
    spec: [
      { label: "工種", value: "砂防堰堤・渓流保全工" },
      { label: "堤高", value: "約14.5m" },
      { label: "工期", value: "2021.04 – 2022.12" },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
