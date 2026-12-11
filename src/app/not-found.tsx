import { ArrowLink } from "@/components/ui/primitives";

export const metadata = { title: "ページが見つかりません" };

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] items-center bg-navy-deep pt-24 text-white">
      <div className="container-x">
        <p className="eyebrow text-white/50">404 — Not Found</p>
        <h1 className="font-display mt-8 text-[clamp(3.5rem,11vw,10rem)] font-black uppercase">
          Page not<br />found<span className="text-accent">.</span>
        </h1>
        <p className="mt-8 max-w-lg text-sm leading-loose text-white/70">
          お探しのページは見つかりませんでした。移動または削除された可能性があります。
        </p>
        <div className="mt-10">
          <ArrowLink href="/" tone="light">
            トップページへ戻る
          </ArrowLink>
        </div>
      </div>
    </section>
  );
}
