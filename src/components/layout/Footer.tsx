import Link from "next/link";
import { company } from "@/data/company";
import { contactNav, navigation } from "@/data/navigation";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div className="container-x pt-24 pb-10 lg:pt-32">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-8 text-sm text-white/70">{company.nameJa}</p>
            <address className="mt-2 text-sm not-italic leading-relaxed text-white/50">
              {company.address.postal}
              <br />
              {company.address.line}
              <br />
              TEL {company.tel}
            </address>
          </div>

          <nav aria-label="フッターナビゲーション" className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4 lg:col-span-8">
            {[...navigation, contactNav].map((item) => (
              <div key={item.label}>
                <Link href={item.href} className="font-display text-sm font-bold tracking-[0.14em] hover:text-accent">
                  {item.label}
                </Link>
                {item.children && (
                  <ul className="mt-4 space-y-2">
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link href={c.href} className="text-[0.8rem] text-white/50 transition-colors hover:text-white">
                          {c.labelJa}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </nav>
        </div>

        <p
          aria-hidden
          className="font-display mt-24 select-none whitespace-nowrap text-[clamp(3.5rem,14vw,15rem)] font-black text-white/[0.06]"
        >
          NAKAMURA
        </p>

        <div className="mt-6 flex flex-col gap-4 border-t border-white/10 pt-8 text-xs text-white/50 md:flex-row md:items-center md:justify-between">
          <p>
            ※ 本サイトはデモンストレーション用に制作したものであり、掲載している企業情報・施工実績・人物・ニュースはすべて架空です。写真はイメージです（Unsplash）。
          </p>
          <p className="font-display shrink-0 tracking-[0.14em]">© 2026 NAKAMURA CONSTRUCTION (DEMO)</p>
        </div>
      </div>
    </footer>
  );
}
