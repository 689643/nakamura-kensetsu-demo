/**
 * 会社情報（DEMO）
 * ------------------------------------------------------------
 * 本サイトはデモ用であり、ここに記載する企業情報はすべて架空です。
 * 実在の企業・人物・許可番号とは一切関係ありません。
 * 将来CMSへ移行する場合は、この型（CompanyProfile）をスキーマとして利用します。
 */

export type CompanyProfile = {
  nameJa: string;
  nameEn: string;
  tagline: string;
  taglineJa: string;
  philosophy: { title: string; body: string };
  representative: { title: string; name: string };
  founded: string;
  established: string;
  capital: string;
  employees: string;
  address: { postal: string; line: string };
  tel: string;
  businesses: string[];
  licenses: string[];
  isDemo: true;
};

export const company: CompanyProfile = {
  nameJa: "中村建設株式会社",
  nameEn: "NAKAMURA CONSTRUCTION CO., LTD.",
  tagline: "BUILDING THE FUTURE.",
  taglineJa: "未来を、建設する。",
  philosophy: {
    title: "誠実な技術で、百年先の風景をつくる。",
    body: "山と川に囲まれた信州で、私たちは道をひらき、橋を架け、人が集う建築をつくってきました。土地を読み、自然と向き合い、確かな技術で応える。その積み重ねが、次の世代の暮らしの土台になると信じています。",
  },
  representative: { title: "代表取締役社長", name: "中村 健一" },
  founded: "1952年",
  established: "1961年4月",
  capital: "1億円",
  employees: "248名（2026年4月時点）",
  address: { postal: "〒390-0000", line: "長野県松本市〇〇町1-2-3" },
  tel: "0263-00-0000",
  businesses: [
    "建築工事の設計・施工",
    "土木工事の施工（道路・橋梁・河川・トンネル）",
    "施工管理・コンストラクションマネジメント",
    "リニューアル・耐震改修",
  ],
  licenses: ["建設業許可（DEMO表記のため番号は記載しません）", "一級建築士事務所登録（DEMO）"],
  isDemo: true,
};

/** 数字で見る中村建設（DEMO値） */
export const stats = [
  { value: "74", unit: "年", label: "創業からの歩み" },
  { value: "3,200", unit: "件+", label: "累計施工実績" },
  { value: "186", unit: "名", label: "有資格技術者" },
  { value: "0", unit: "件", label: "重大災害（直近5年）" },
] as const;

/** 代表メッセージ（DEMO・架空） */
export const presidentMessage = {
  heading: "地図に残る仕事を、次の世代へ手渡すために。",
  body: [
    "中村建設は1952年、松本の小さな土木会社として創業しました。戦後の道路整備から始まり、橋、学校、病院、そして人々が集う文化施設へ。私たちの仕事は、いつの時代も地域の暮らしとともにありました。",
    "いま建設業は、人口減少、担い手不足、気候変動による災害の激甚化という大きな転換点に立っています。だからこそ私たちは、技術とデジタルへの投資を惜しまず、現場で働く一人ひとりが誇りを持てる会社であり続けたいと考えています。",
    "「BUILDING THE FUTURE. 未来を、建設する。」この言葉には、目の前の建物や道路の先にある、百年後の信州の風景をつくるという覚悟を込めました。これからも誠実な技術で、社会の未来に応えてまいります。",
  ],
};

/** 沿革（DEMO・架空） */
export const history = [
  { year: "1952", title: "創業", body: "松本市にて中村土木店として創業。道路・河川工事を手がける。" },
  { year: "1961", title: "法人化", body: "中村建設株式会社を設立。建築部門を新設する。" },
  { year: "1978", title: "橋梁分野へ進出", body: "県内初となる大規模PC橋の下部工を担当（DEMO）。" },
  { year: "1994", title: "一級建築士事務所を開設", body: "設計から施工まで一貫して担う体制を整える。" },
  { year: "2008", title: "リニューアル事業部を設立", body: "耐震改修・長寿命化工事への本格参入。" },
  { year: "2019", title: "ICT施工を全面導入", body: "ドローン測量・3次元設計データによる施工を標準化。" },
  { year: "2026", title: "BIM/CIM 全現場導入", body: "すべての現場でデジタルツインを活用した施工管理を開始。" },
] as const;

/** 経営方針（DEMO・架空） */
export const policies = [
  { no: "01", title: "品質で信頼に応える", body: "見えなくなる部分にこそ手を抜かない。記録と検査の徹底で、百年使える品質をお約束します。" },
  { no: "02", title: "安全をすべてに優先する", body: "現場で働くすべての人が、毎日無事に家へ帰ること。それが私たちの最初の目標です。" },
  { no: "03", title: "技術で未来をひらく", body: "デジタル技術と新工法への投資を続け、建設業の生産性と働き方を変えていきます。" },
  { no: "04", title: "地域とともに歩む", body: "災害対応、雇用、次世代育成を通じて、地域社会に必要とされる企業であり続けます。" },
] as const;

/** 会社概要の表（DEMO・架空） */
export const profileRows = [
  { label: "商号", value: `${company.nameJa}（${company.nameEn}）` },
  { label: "創業", value: company.founded },
  { label: "設立", value: company.established },
  { label: "代表者", value: `${company.representative.title}　${company.representative.name}` },
  { label: "資本金", value: company.capital },
  { label: "従業員数", value: company.employees },
  { label: "本社所在地", value: `${company.address.postal} ${company.address.line}` },
  { label: "電話番号", value: company.tel },
  { label: "事業内容", value: company.businesses.join("／") },
  { label: "許可・登録", value: company.licenses.join("／") },
];
