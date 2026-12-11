"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { contactNav, navigation } from "@/data/navigation";
import { Logo } from "./Logo";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // メニュー表示中：スクロール固定・Escで閉じる・フォーカス移動
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    menuRef.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const solid = scrolled && !open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,color,box-shadow] duration-500 ${
        solid ? "bg-white/92 text-ink shadow-[0_1px_0_var(--color-line)] backdrop-blur-md" : "text-white"
      }`}
    >
      <div className="container-x flex h-[72px] items-center justify-between lg:h-[88px]">
        <Link href="/" className="relative z-10">
          <Logo />
          <span className="sr-only">トップページ</span>
        </Link>

        <nav aria-label="グローバルナビゲーション" className="hidden xl:block">
          <ul className="flex items-center gap-8">
            {navigation.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  aria-current={isCurrent(item.href) ? "page" : undefined}
                  className="group relative block py-2 font-display text-[0.8rem] font-semibold tracking-[0.14em]"
                >
                  {item.label}
                  <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-current transition-transform duration-500 ease-out group-hover:scale-x-100 group-aria-[current=page]:scale-x-100" />
                </Link>
              </li>
            ))}
            <li>
              <Link
                href={contactNav.href}
                className="ml-2 inline-flex items-center bg-accent px-6 py-3 font-display text-[0.8rem] font-semibold tracking-[0.14em] text-ink transition-colors hover:bg-navy hover:text-white"
              >
                {contactNav.label}
              </Link>
            </li>
          </ul>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "メニューを閉じる" : "メニューを開く"}
          className="relative z-10 -mr-2 flex h-12 w-12 items-center justify-center xl:hidden"
        >
          <span className="relative block h-3 w-7">
            <span
              className={`absolute left-0 top-0 h-[1.5px] w-full bg-current transition-transform duration-500 ${open ? "translate-y-[5px] rotate-45" : ""}`}
            />
            <span
              className={`absolute bottom-0 left-0 h-[1.5px] w-full bg-current transition-transform duration-500 ${open ? "-translate-y-[5.5px] -rotate-45" : ""}`}
            />
          </span>
        </button>
      </div>

      {/* Mobile / Tablet menu */}
      <div
        id="mobile-menu"
        ref={menuRef}
        hidden={!open}
        className="fixed inset-0 overflow-y-auto bg-navy-deep text-white xl:hidden"
      >
        <nav aria-label="モバイルナビゲーション" className="container-x flex min-h-full flex-col pb-10 pt-28">
          <ul className="flex-1">
            {[...navigation, contactNav].map((item, i) => (
              <li
                key={item.label}
                className="border-b border-white/10"
                style={{ animation: `menu-in 0.7s ${80 + i * 50}ms cubic-bezier(0.16,1,0.3,1) both` }}
              >
                <Link href={item.href} onClick={() => setOpen(false)} className="flex items-baseline justify-between gap-4 py-4">
                  <span className="font-display text-[clamp(1.6rem,7vw,3.2rem)] font-extrabold">{item.label}</span>
                  <span className="shrink-0 text-xs text-white/60">{item.labelJa}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-xs text-white/50">※ 本サイトは架空企業のデモサイトです。</p>
        </nav>
        <style>{`@keyframes menu-in{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}@media (prefers-reduced-motion:reduce){#mobile-menu li{animation:none!important}}`}</style>
      </div>
    </header>
  );
}
