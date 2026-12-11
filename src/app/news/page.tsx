import type { Metadata } from "next";
import { news } from "@/data/news";
import { SubPage } from "@/components/ui/SubPage";
import { NewsList } from "@/components/news/NewsList";

export const metadata: Metadata = {
  title: "お知らせ",
  alternates: { canonical: "/news" },
  description: "中村建設のお知らせ・プレスリリース・新着情報（架空企業のデモサイト・掲載記事はすべて架空です）。",
};

export default function NewsPage() {
  return (
    <SubPage en={["News"]} ja="お知らせ" lead="お知らせ、プレスリリース、施工実績や採用に関する新着情報をお届けします。" crumbs={[{ label: "お知らせ" }]}>
      <section aria-label="お知らせ一覧" className="bg-paper py-[clamp(4rem,8vw,7rem)]">
        <div className="container-x max-w-[1200px]">
          <NewsList items={news} />
          <p className="mt-12 text-[0.7rem] text-stone">※ 掲載している記事はすべてデモ用の架空のものです。</p>
        </div>
      </section>
    </SubPage>
  );
}
