import Image from "next/image";
import { company, stats } from "@/data/company";
import { ArrowLink, Contours, RiseLines, SectionLabel } from "@/components/ui/primitives";

export function BrandMessage() {
  return (
    <section id="message" aria-labelledby="message-title" className="relative overflow-hidden bg-paper py-[clamp(6rem,14vw,13rem)]">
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

        {/* 写真と数字の重なり */}
        <div className="mt-[clamp(5rem,10vw,9rem)] grid items-end gap-10 lg:grid-cols-12">
          <figure data-reveal className="relative aspect-[4/5] overflow-hidden sm:aspect-[16/10] lg:col-span-6 lg:aspect-[4/5]">
            <Image
              src="/images/message.jpg"
              alt="陰影の美しい建築ファサードのディテール（イメージ）"
              fill
              sizes="(min-width:1024px) 50vw, 100vw"
              className="zoom-media object-cover"
            />
          </figure>

          <dl className="grid grid-cols-2 gap-x-6 gap-y-12 lg:col-span-6 lg:-ml-[8vw] lg:bg-paper lg:p-12 lg:pl-[calc(8vw+3rem)]">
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
            <p className="col-span-2 text-[0.7rem] text-stone">※ 数値はすべてデモ用の架空データです。</p>
          </dl>
        </div>
      </div>
    </section>
  );
}
