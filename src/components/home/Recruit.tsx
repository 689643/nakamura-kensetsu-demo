import Image from "next/image";
import { ArrowLink, Ja, RiseLines, SectionLabel } from "@/components/ui/primitives";

export function Recruit() {
  return (
    <section id="recruit" aria-labelledby="recruit-title" className="relative overflow-hidden bg-ink text-white">
      <div className="grid lg:grid-cols-12">
        <div data-reveal className="relative aspect-[4/3] overflow-hidden lg:order-2 lg:col-span-7 lg:aspect-auto lg:min-h-[90svh]">
          <Image
            src="/images/recruit.jpg"
            alt="現場で打ち合わせをする建設技術者たち（イメージ）"
            fill
            sizes="(min-width:1024px) 58vw, 100vw"
            className="zoom-media object-cover"
          />
        </div>

        <div className="relative flex flex-col justify-center px-[clamp(1rem,4vw,3.5rem)] py-20 lg:col-span-5 lg:py-32">
          <SectionLabel index="08" tone="light">
            Recruit
          </SectionLabel>
          <RiseLines
            lines={["Build", "your", <>future<span className="text-accent">.</span></>]}
            className="font-display mt-10 text-[clamp(3.6rem,9vw,9rem)] font-black uppercase lg:-mr-[14vw] lg:relative lg:z-10"
          />
          <h2 id="recruit-title" className="mt-10 text-xl font-bold tracking-[0.12em]">
            <Ja>つくる人を、つくる会社。</Ja>
          </h2>
          <p data-reveal className="reveal mt-4 max-w-md text-sm leading-[2.1] text-white/75">
            地図に残る仕事を、自分の手で。若手のうちから大きな現場を任せ、資格取得や技術研修で一人ひとりの成長を支えます。
          </p>
          <ul className="mt-10 grid max-w-md grid-cols-3 border-t border-white/15 text-center">
            {[
              { k: "新卒採用", v: "施工管理 / 設計" },
              { k: "キャリア採用", v: "技術職 / 事務職" },
              { k: "社員紹介", v: "People" },
            ].map((x) => (
              <li key={x.k} className="border-b border-r border-white/15 px-2 py-5 last:border-r-0">
                <p className="text-sm font-bold">{x.k}</p>
                <p className="mt-1 text-[0.7rem] text-white/50">{x.v}</p>
              </li>
            ))}
          </ul>
          <div data-reveal className="reveal mt-12">
            <ArrowLink href="/recruit" accent>
              採用情報を見る
            </ArrowLink>
          </div>
        </div>
      </div>
    </section>
  );
}
