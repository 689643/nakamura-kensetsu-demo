import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { SubPage } from "@/components/ui/SubPage";
import { ProjectGrid } from "@/components/projects/ProjectGrid";

export const metadata: Metadata = {
  title: "施工実績",
  alternates: { canonical: "/projects" },
  description: "中村建設の建築・土木の施工実績をご紹介します（架空企業のデモサイト・掲載実績はすべて架空です）。",
};

export default function ProjectsPage() {
  return (
    <SubPage
      en={["Projects"]}
      ja="施工実績"
      lead="研究施設から橋梁、砂防施設まで。信州の各地で手がけてきたプロジェクトの一部をご紹介します。"
      image="/images/project-04.jpg"
      crumbs={[{ label: "施工実績" }]}
    >
      <section aria-label="施工実績一覧" className="bg-paper py-[clamp(4rem,8vw,7rem)]">
        <div className="container-x">
          <ProjectGrid projects={projects} />
          <p className="mt-20 text-[0.7rem] text-stone">※ 掲載している施工実績はすべて架空のものです。写真はイメージです（Unsplash）。</p>
        </div>
      </section>
    </SubPage>
  );
}
