import Image from "next/image";
import Link from "next/link";
import { categoryLabel, projects } from "@/data/projects";
import { ArrowLink, RiseLines, SectionLabel } from "@/components/ui/primitives";

/** 非対称グリッドのレイアウト（6件分）。件数が増えたら繰り返し適用する。 */
const layout = [
  { col: "lg:col-span-7", aspect: "aspect-[4/3]", offset: "" },
  { col: "lg:col-span-4 lg:col-start-9", aspect: "aspect-[3/4]", offset: "lg:mt-48" },
  { col: "lg:col-span-5", aspect: "aspect-[4/5]", offset: "lg:-mt-24" },
  { col: "lg:col-span-6 lg:col-start-7", aspect: "aspect-[16/11]", offset: "lg:mt-24" },
  { col: "lg:col-span-4 lg:col-start-2", aspect: "aspect-[1/1]", offset: "" },
  { col: "lg:col-span-6 lg:col-start-7", aspect: "aspect-[4/3]", offset: "lg:-mt-12" },
];

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="bg-paper py-[clamp(6rem,12vw,11rem)]">
      <div className="container-x">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel index="03">Projects</SectionLabel>
            <RiseLines
              lines={["Selected", "Works"]}
              className="font-display mt-10 text-[clamp(3.2rem,10vw,10rem)] font-black uppercase"
            />
            <h2 id="projects-title" className="sr-only">
              施工実績
            </h2>
          </div>
          <div data-reveal className="reveal">
            <ArrowLink href="/projects">施工実績一覧</ArrowLink>
          </div>
        </div>

        <ul className="mt-20 grid gap-x-6 gap-y-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-y-20">
          {projects.map((p, i) => {
            const l = layout[i % layout.length];
            const cat = categoryLabel[p.category];
            return (
              <li
                key={p.slug}
                className={`group relative has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-accent ${l.col} ${l.offset}`}
              >
                <div>
                  <div data-reveal className={`relative overflow-hidden bg-mist ${l.aspect}`}>
                    <Image
                      src={p.image}
                      alt={p.alt}
                      fill
                      sizes="(min-width:1024px) 50vw, (min-width:640px) 50vw, 100vw"
                      className="zoom-media object-cover transition-transform duration-[1.6s] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
                    />
                    <span className="font-display absolute left-0 top-0 bg-paper px-3 py-2 text-[0.7rem] font-bold tracking-[0.18em]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="mt-5 flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between lg:gap-6">
                    <div>
                      <p className="eyebrow flex items-center gap-2 text-stone">
                        <span
                          aria-hidden
                          className={`inline-block h-1.5 w-1.5 ${p.category === "civil" ? "bg-navy" : "bg-ink"}`}
                        />
                        {cat.en} ／ {cat.ja}
                      </p>
                      <h3 className="mt-3 text-lg font-bold leading-snug tracking-[0.06em] transition-colors group-hover:text-accent">
                        <Link
                          href={`/projects/${p.slug}`}
                          className="after:absolute after:inset-0 focus-visible:outline-none"
                        >
                          {p.name}
                        </Link>
                      </h3>
                      <p className="font-display mt-1 text-[0.7rem] font-semibold tracking-[0.12em] text-stone">
                        {p.nameEn}
                      </p>
                    </div>
                    <dl className="flex shrink-0 items-baseline gap-4 text-xs leading-relaxed text-ink/70 lg:block lg:text-right">
                      <dt className="sr-only">所在地</dt>
                      <dd>{p.location}</dd>
                      <dt className="sr-only">竣工</dt>
                      <dd className="font-display text-sm font-bold text-ink lg:mt-1">{p.completed}</dd>
                    </dl>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
        <p className="mt-16 text-[0.7rem] text-stone">
          ※ 掲載している施工実績はすべて架空のものです。写真はイメージです。
        </p>
      </div>
    </section>
  );
}
