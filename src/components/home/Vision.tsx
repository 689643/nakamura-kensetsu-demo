import Image from "next/image";
import { RiseLines, SectionLabel } from "@/components/ui/primitives";

const keywords = ["Innovation", "Architecture", "Engineering", "Construction", "Future", "Sustainability", "Trust", "Humanity"];

export function Vision() {
  return (
    <section id="vision" aria-labelledby="vision-title" className="relative overflow-hidden bg-navy-deep text-white">
      <div data-reveal className="absolute inset-0">
        <Image src="/images/vision.jpg" alt="" fill sizes="100vw" className="zoom-media object-cover opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/30 to-navy-deep/60" />
      </div>

      <div className="container-x relative flex min-h-[110svh] flex-col justify-center py-32">
        <SectionLabel index="05" tone="light">
          Vision
        </SectionLabel>
        <RiseLines
          lines={["Above the", <>clouds, beyond<span className="text-accent">.</span></>]}
          className="font-display mt-10 text-[clamp(3rem,10vw,11rem)] font-black"
        />
        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <h2 id="vision-title" data-reveal className="reveal text-[clamp(1.4rem,2.8vw,2.4rem)] font-bold leading-relaxed tracking-[0.1em] lg:col-span-6">
            <span className="inline-block">山と、まちと、</span>
            <span className="inline-block">人の未来をつなぐ。</span>
          </h2>
          <p data-reveal className="reveal text-sm leading-[2.2] text-white/80 lg:col-span-4 lg:col-start-8" style={{ "--delay": "120ms" } as React.CSSProperties}>
            人口減少、気候変動、老朽化するインフラ。建設業がこれから向き合う課題は、どれも大きく複雑です。私たちは技術とデータ、そして地域への誠実さで、その一つひとつに応えていきます。雲の上から見渡すように、百年先の信州を描きながら。
          </p>
        </div>
      </div>

      {/* ブランドキーワードの流れる帯 */}
      <div aria-hidden className="relative overflow-hidden border-t border-white/15 py-6">
        <div className="marquee flex w-max gap-12 whitespace-nowrap">
          {[...keywords, ...keywords].map((k, i) => (
            <span key={i} className="font-display flex items-center gap-12 text-2xl font-bold uppercase text-white/60 md:text-4xl">
              {k}
              <span className="h-2 w-2 bg-accent" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
