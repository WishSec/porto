import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <section id="projects" className="border-b-2 border-ink bg-paper">
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-20">
        <span className="font-mono text-xs uppercase tracking-widest text-rust">
          03 — Proyek
        </span>
        <h2 className="mt-2 max-w-lg font-display text-3xl leading-tight text-ink sm:text-4xl">
          Beberapa proyek yang sudah dikerjakan
        </h2>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <article
              key={p.title}
              className="paper-card flex flex-col justify-between p-5"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <p className="font-mono text-[11px] uppercase tracking-widest text-rust">
                    {p.role}
                  </p>
                  <p className="whitespace-nowrap font-mono text-[11px] text-ink-soft">
                    {p.period}
                  </p>
                </div>
                <h3 className="mt-2 font-display text-xl leading-tight text-ink">
                  {p.title}
                </h3>
                <ul className="mt-3 space-y-1.5 text-[13.5px] leading-snug text-ink-soft">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex gap-2">
                      <span className="mt-1 text-rust">▪</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {p.stack.map((s) => (
                  <span
                    key={s}
                    className="border border-ink/30 px-2 py-0.5 font-mono text-[10.5px] text-ink-soft"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
