import { achievements, certifications } from "@/lib/data";

export default function Achievements() {
  return (
    <section id="achievements" className="border-b-2 border-ink">
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-20">
        <span className="font-mono text-xs uppercase tracking-widest text-rust">
          04 — Pencapaian
        </span>
        <h2 className="mt-2 max-w-lg font-display text-3xl leading-tight text-ink sm:text-4xl">
          Rekam jejak singkat
        </h2>

        <div className="mt-10 grid gap-10 lg:grid-cols-2">
          <div>
            <h3 className="mb-4 font-mono text-[13px] font-semibold uppercase tracking-wide text-ink-soft">
              Kompetisi
            </h3>
            <ol className="space-y-4 border-l-2 border-ink pl-5">
              {achievements.map((a) => (
                <li key={a.title} className="relative">
                  <span className="absolute -left-[27px] top-1 h-3 w-3 rounded-full border-2 border-ink bg-mustard" />
                  <p className="font-mono text-[11px] text-rust">{a.year}</p>
                  <p className="font-display text-lg leading-snug text-ink">
                    {a.title}
                  </p>
                  <p className="text-[13.5px] text-ink-soft">{a.place}</p>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h3 className="mb-4 font-mono text-[13px] font-semibold uppercase tracking-wide text-ink-soft">
              Sertifikasi
            </h3>
            <div className="space-y-3">
              {certifications.map((c) => (
                <div key={c.title} className="paper-card flex items-center gap-4 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-pine font-mono text-[11px] font-bold text-paper">
                    {c.year}
                  </div>
                  <div>
                    <p className="font-display text-base leading-tight text-ink">
                      {c.title}
                    </p>
                    <p className="text-[13px] text-ink-soft">{c.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
