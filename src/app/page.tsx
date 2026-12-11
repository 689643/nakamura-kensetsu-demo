import { Hero } from "@/components/home/Hero";
import { BrandMessage } from "@/components/home/BrandMessage";
import { Business } from "@/components/home/Business";
import { Projects } from "@/components/home/Projects";
import { Technology } from "@/components/home/Technology";
import { Vision } from "@/components/home/Vision";
import { Sustainability } from "@/components/home/Sustainability";
import { News } from "@/components/home/News";
import { Recruit } from "@/components/home/Recruit";
import { Contact } from "@/components/home/Contact";
import { company } from "@/data/company";
import { RevealObserver } from "@/components/ui/RevealObserver";

export default function Home() {
  // 構造化データ（DEMOのため最小限・架空情報）
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: `${company.nameJa}（DEMO）`,
    alternateName: company.nameEn,
    slogan: company.tagline,
    address: { "@type": "PostalAddress", addressRegion: "長野県", addressCountry: "JP" },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />
      <BrandMessage />
      <Business />
      <Projects />
      <Technology />
      <Vision />
      <Sustainability />
      <News />
      <Recruit />
      <Contact />
      {/* ページ内の要素と同じ境界でハイドレーションさせるため、各ページ末尾に置く */}
      <RevealObserver />
    </>
  );
}
