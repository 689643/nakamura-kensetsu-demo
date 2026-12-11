import { NextResponse, type NextRequest } from "next/server";
import { projects } from "@/data/projects";
import { news } from "@/data/news";

/**
 * 存在しない施工実績・ニュースの URL に 404 ステータスを返す。
 *
 * Cache Components 有効時は、ページ内の notFound() がページの外枠（シェル）を送信した後に実行されるため、
 * 404 画面は表示されてもステータスが 200 のまま（ソフト 404）になる。
 * 描画前のこの段階で ID を確認し、存在しないルートへ書き換えて 404 ページを返す。
 */
const projectSlugs = new Set(projects.map((p) => p.slug));
const newsIds = new Set(news.map((n) => n.id));

export function proxy(request: NextRequest) {
  const [, section, id] = request.nextUrl.pathname.split("/");
  const known = section === "projects" ? projectSlugs.has(id) : newsIds.has(id);
  if (!known) {
    return NextResponse.rewrite(new URL("/_not-found-resource", request.url));
  }
}

export const config = {
  matcher: ["/projects/:id", "/news/:id"],
};
