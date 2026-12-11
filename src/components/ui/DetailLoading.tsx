/** 詳細ページ遷移中の表示（App Shell）。動的パラメータの解決を待つ間、即座に表示される。 */
export function DetailLoading() {
  return (
    <div aria-busy="true" aria-live="polite" className="min-h-[92svh] bg-navy-deep">
      <div className="container-x flex min-h-[92svh] flex-col justify-end pb-20">
        <span className="sr-only">読み込み中</span>
        <div className="h-3 w-40 animate-pulse bg-white/15" />
        <div className="mt-8 h-16 w-3/4 max-w-3xl animate-pulse bg-white/10" />
        <div className="mt-6 h-6 w-1/3 animate-pulse bg-white/10" />
      </div>
    </div>
  );
}
