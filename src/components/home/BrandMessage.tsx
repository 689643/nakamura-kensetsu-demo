import { BrandReel } from "@/components/home/BrandReel";
import { company, stats } from "@/data/company";
import { ArrowLink, Contours, RiseLines, SectionLabel } from "@/components/ui/primitives";

export function BrandMessage() {
  return (
    <section
      id="message"
      aria-labelledby="message-title"
      className="relative overflow-hidden bg-paper py-[clamp(6rem,14vw,13rem)]"
    >
      <Contours className="pointer-events-none absolute -right-[20vw] -top-[10vw] h-[80vw] w-[80vw] text-ink/[0.06] lg:h-[60vw] lg:w-[60vw]" />

      <div className="container-x relative">
        <SectionLabel index="01">Brand Message</SectionLabel>

        <div className="mt-14 grid gap-14 lg:mt-20 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7 lg:col-start-2">
            <RiseLines
              lines={["誠実な技術で、", "百年先の風景を", "つくる。"]}
              className="text-[clamp(2.1rem,5.6vw,5.4rem)] font-bold leading-[1.25] tracking-[0.04em]"
            />
            <h2 id="message-title" className="sr-only">
              {company.philosophy.title}
            </h2>
          </div>

          <div className="lg:col-span-4 lg:col-start-9 lg:pt-6">
            <p data-reveal className="reveal text-[0.95rem] leading-[2.2] text-ink/80">
              {company.philosophy.body}
            </p>
            <div data-reveal className="reveal mt-10" style={{ "--delay": "150ms" } as React.CSSProperties}>
              <ArrowLink href="/about">企業情報を見る</ArrowLink>
            </div>
          </div>
        </div>

        {/* ブランドムービーと数字 */}
        <div className="mt-[clamp(5rem,10vw,9rem)] grid items-end gap-14 md:grid-cols-12 md:gap-8">
          <div
            data-reveal
            className="reveal mx-auto w-full max-w-[400px] md:col-span-5 md:max-w-none lg:col-span-4 lg:col-start-2"
          >
            <BrandReel />
          </div>

          <div className="md:col-span-7 lg:col-span-6 lg:col-start-7 lg:pb-10">
            <dl className="grid grid-cols-2 gap-x-6 gap-y-12">
              {stats.map((s, i) => (
                <div
                  key={s.label}
                  data-reveal
                  className="reveal border-t border-ink pt-5"
                  style={{ "--delay": `${i * 90}ms` } as React.CSSProperties}
                >
                  <dt className="text-xs text-stone">{s.label}</dt>
                  <dd className="mt-3 flex items-baseline gap-1">
                    <span className="font-display text-[clamp(3.2rem,7vw,6.5rem)] font-extrabold">{s.value}</span>
                    <span className="whitespace-nowrap text-sm font-medium">{s.unit}</span>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-12 text-[0.7rem] text-stone">※ 数値はすべてデモ用の架空データです。</p>
          </div>
        </div>
      </div>
    </section>
  );
}
