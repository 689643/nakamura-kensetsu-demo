/** DEMO用のワードマーク（実在企業のロゴではありません） */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <svg aria-hidden width="34" height="34" viewBox="0 0 34 34" fill="none">
        <rect x="0.75" y="0.75" width="32.5" height="32.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M7 26 L14 11 L19 19 L22 15 L27 26" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="bevel" />
        <circle cx="24" cy="9" r="2.2" fill="var(--color-accent)" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.05rem] font-extrabold tracking-[-0.01em]">NAKAMURA</span>
        <span className="mt-1 text-[0.62rem] font-medium tracking-[0.32em]">中村建設</span>
      </span>
    </span>
  );
}
