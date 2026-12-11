import Image from "next/image";
import { RiseLines } from "@/components/ui/primitives";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="intro relative h-[100svh] min-h-[640px] overflow-hidden bg-navy-deep text-white">
      <div className="absolute inset-0">
        <Image
          src="/images/hero.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="hero-drift object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-deep/70 via-navy-deep/10 to-navy-deep/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/60 to-transparent" />
      </div>

      {/* 縦書きのサブ情報 */}
      <p className="eyebrow absolute right-[clamp(1rem,4vw,3.5rem)] top-1/2 hidden -translate-y-1/2 rotate-90 origin-right text-white/60 md:block">
        Shinshu, Japan — Since 1952
      </p>

      <div className="container-x relative flex h-full flex-col justify-end pb-[clamp(5rem,10vh,8rem)]">
        <h1 id="hero-title">
          <span className="sr-only">中村建設 — </span>
          <RiseLines
            as="span"
            baseDelay={250}
            className="font-display block text-[clamp(3.6rem,13.5vw,15.5rem)] font-black uppercase"
            lines={[
              "Building",
              <>
                The Future<span className="text-accent">.</span>
              </>,
            ]}
          />
          <span data-reveal className="reveal mt-8 block text-[clamp(1.15rem,2.4vw,2rem)] font-medium tracking-[0.18em]" style={{ "--delay": "700ms" } as React.CSSProperties}>
            未来を、建設する。
          </span>
        </h1>

        <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p data-reveal className="reveal max-w-md text-sm leading-loose text-white/75" style={{ "--delay": "550ms" } as React.CSSProperties}>
            建築と土木。ふたつの技術で、信州から次の時代の都市と暮らしの土台をつくる。
          </p>
          <a href="#message" className="group hidden items-center gap-4 md:flex" aria-label="Scroll（次のセクションへ）">
            <span className="eyebrow text-white/70 group-hover:text-white">Scroll</span>
            <span className="relative block h-16 w-px overflow-hidden bg-white/20">
              <span className="scroll-line absolute inset-0 bg-white" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
