import type { Metadata } from "next";
import Image from "next/image";
import { Chapter, SubPage } from "@/components/ui/SubPage";

export const metadata: Metadata = {
  title: "技術・品質",
  alternates: { canonical: "/technology" },
  description: "中村建設の技術力、品質管理、安全管理、技術開発、DXへの取り組みをご紹介します（架空企業のデモサイト）。",
};

function Points({ items, tone = "light" }: { items: { title: string; body: string }[]; tone?: "light" | "dark" }) {
  return (
    <ul className={`grid gap-px sm:grid-cols-2 lg:grid-cols-3 ${tone === "dark" ? "bg-white/15" : "bg-line"}`}>
      {items.map((it, i) => (
        <li key={it.title} data-reveal className={`reveal p-8 lg:p-10 ${tone === "dark" ? "bg-navy" : "bg-paper"}`} style={{ "--delay": `${i * 70}ms` } as React.CSSProperties}>
          <span className={`font-display text-sm font-bold ${tone === "dark" ? "text-white/50" : "text-stone"}`}>{String(i + 1).padStart(2, "0")}</span>
          <h3 className="mt-6 text-lg font-bold tracking-[0.08em]">{it.title}</h3>
          <p className={`mt-3 text-sm leading-[2.1] ${tone === "dark" ? "text-white/75" : "text-ink/75"}`}>{it.body}</p>
        </li>
      ))}
    </ul>
  );
}

function Metric({ value, unit, label }: { value: string; unit: string; label: string }) {
  return (
    <div data-reveal className="reveal border-t border-ink pt-5">
      <p className="text-xs text-stone">{label}</p>
      <p className="mt-3 flex items-baseline gap-1">
        <span className="font-display text-[clamp(3rem,6vw,5.5rem)] font-black">{value}</span>
        <span className="whitespace-nowrap text-sm font-bold">{unit}</span>
      </p>
    </div>
  );
}

export default function TechnologyPage() {
  return (
    <SubPage
      en={["Technology"]}
      ja="技術・品質"
      lead="確かな精度は、社会との約束です。信州の厳しい自然条件で磨いてきた技術を、品質・安全・デジタルの力でさらに進化させています。"
      image="/images/technology.jpg"
      crumbs={[{ label: "技術・品質" }]}
      anchors={[
        { label: "技術力", href: "#engineering" },
        { label: "品質管理", href: "#quality" },
        { label: "安全管理", href: "#safety" },
        { label: "技術開発", href: "#rd" },
        { label: "DX", href: "#dx" },
      ]}
    >
      <Chapter id="engineering" no="01" en="Engineering" ja="技術力 — 厳しい条件が、技術を磨いた。">
        <div className="grid gap-12 lg:grid-cols-12">
          <p data-reveal className="reveal text-[0.95rem] leading-[2.2] text-ink/80 lg:col-span-6">
            急峻な地形、豪雪、寒冷な気候。信州での施工は、常に自然条件との対話です。私たちはこの環境で、寒中コンクリートや山岳地の仮設計画など、独自のノウハウを積み重ねてきました。
          </p>
          <div className="grid grid-cols-2 gap-8 lg:col-span-5 lg:col-start-8">
            <Metric value="186" unit="名" label="有資格技術者（DEMO）" />
            <Metric value="52" unit="名" label="一級施工管理技士（DEMO）" />
          </div>
        </div>
      </Chapter>

      <Chapter id="quality" no="02" en="Quality Control" ja="品質管理 — 見えなくなる部分にこそ。" tone="mist">
        <Points
          items={[
            { title: "段階ごとの検査基準", body: "配筋・型枠・打設など工程ごとにチェックリストを設け、社内検査と第三者確認を組み合わせています。" },
            { title: "記録のデジタル一元化", body: "検査記録・写真・計測データをクラウドで管理。完成後もいつでも追跡できます。" },
            { title: "品質教育の継続", body: "若手からベテランまで、年間を通じた品質研修と現場での技術伝承を行っています。" },
          ]}
        />
      </Chapter>

      <Chapter id="safety" no="03" en="Safety" ja="安全管理 — 全員が、毎日無事に帰るために。" tone="dark">
        <div className="mb-14 grid gap-8 sm:grid-cols-3">
          {[
            { v: "0", u: "件", l: "重大災害（直近5年・DEMO）" },
            { v: "365", u: "日", l: "朝礼での危険予知活動" },
            { v: "100", u: "%", l: "主要現場のセンサー監視率（DEMO）" },
          ].map((m) => (
            <div key={m.l} data-reveal className="reveal border-t border-white/40 pt-5">
              <p className="text-xs text-white/60">{m.l}</p>
              <p className="mt-3 flex items-baseline gap-1">
                <span className="font-display text-[clamp(3rem,6vw,5.5rem)] font-black">{m.v}</span>
                <span className="text-sm font-bold">{m.u}</span>
              </p>
            </div>
          ))}
        </div>
        <Points
          tone="dark"
          items={[
            { title: "危険予知（KY）活動", body: "毎朝の作業前に、その日の作業に潜む危険を全員で洗い出し、対策を共有します。" },
            { title: "センサーによる現場監視", body: "重機の接近検知、作業員のバイタル計測など、IoTで危険の兆候をいち早く捉えます。" },
            { title: "協力会社との安全協議会", body: "協力会社と定期的に安全協議会を開き、ヒヤリハット事例を共有しています。" },
          ]}
        />
      </Chapter>

      <Chapter id="rd" no="04" en="Research & Development" ja="技術開発 — 現場の課題から、新しい工法を。">
        <div className="grid gap-12 lg:grid-cols-12">
          <div data-reveal className="relative aspect-[4/3] overflow-hidden lg:col-span-6">
            <Image src="/images/project-02.jpg" alt="橋脚の鉄筋を組む技術者たち（イメージ）" fill sizes="(min-width:1024px) 50vw, 100vw" className="zoom-media object-cover" />
          </div>
          <ul className="space-y-0 border-t border-line lg:col-span-5 lg:col-start-8">
            {[
              { t: "寒冷地向け低炭素コンクリート", b: "セメント使用量を抑えながら、寒冷地でも所定の強度を確保する配合を研究しています（DEMO）。" },
              { t: "山岳地仮設のプレキャスト化", b: "現場作業を減らし、短い施工期間でも安全に進められる仮設構造を開発中です（DEMO）。" },
              { t: "地域大学との共同研究", b: "インフラ点検の自動化をテーマに、県内の大学と共同研究を進めています（DEMO）。" },
            ].map((x) => (
              <li key={x.t} data-reveal className="reveal border-b border-line py-6">
                <h3 className="font-bold tracking-[0.08em]">{x.t}</h3>
                <p className="mt-2 text-sm leading-loose text-ink/75">{x.b}</p>
              </li>
            ))}
          </ul>
        </div>
      </Chapter>

      <Chapter id="dx" no="05" en="Digital Transformation" ja="DXへの取り組み — データでつながる現場へ。" tone="mist">
        <Points
          items={[
            { title: "BIM/CIM", body: "設計から施工、維持管理までを3次元データでつなぎ、関係者全員が同じ情報で判断できる環境をつくります。" },
            { title: "ドローン測量・ICT施工", body: "ドローンで取得した点群データとICT建機を連動させ、土工の精度と効率を高めています。" },
            { title: "遠隔臨場", body: "ウェアラブルカメラで現場と事務所・発注者をつなぎ、移動時間を削減しています。" },
            { title: "クラウド施工管理", body: "工程・図面・写真をクラウドで共有し、現場の事務作業を大幅に減らしました。" },
            { title: "働き方改革", body: "デジタル化で生まれた時間を、休日の確保と技術の研鑽にあてています。" },
            { title: "データ活用の人材育成", body: "全社員を対象にデジタル研修を実施し、現場からの改善提案を促しています。" },
          ]}
        />
      </Chapter>
    </SubPage>
  );
}
