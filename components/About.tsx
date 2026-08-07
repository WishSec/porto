  import { education } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="border-b-2 border-ink bg-paper">
      <div className="mx-auto grid max-w-5xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.4fr_0.6fr]">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-rust">
            01 — Tentang
          </span>
          <h2 className="mt-2 font-display text-3xl leading-tight text-ink sm:text-4xl">
            Suka membangun,
            <br />
            lebih suka membongkar.
          </h2>
        </div>

        <div className="space-y-6">
          <p className="max-w-xl text-[15px] leading-relaxed text-ink-soft sm:text-base">
            Lulusan Sekolah Menengah Kejuruan (SMK) jurusan Rekayasa Perangkat
            Lunak dengan minat besar di teknologi informasi, pengembangan
            website, dan keamanan siber. Terbiasa mengerjakan proyek dari nol —
            mulai dari merancang antarmuka, menyusun basis data, sampai
            menguji celah keamanannya sendiri. Cepat belajar, mudah
            beradaptasi, komunikasi yang baik, problem solving, dan nyaman bekerja sendiri maupun dalam tim.
          </p>

          <div className="paper-card grid grid-cols-2 gap-px overflow-hidden font-mono text-[13px] sm:grid-cols-4">
            {[
              { k: "sekolah", v: education.school.replace("SMK Negeri 4 ", "SMKN 4 ") },
              { k: "jurusan", v: "RPL" },
              { k: "periode", v: education.period },
              { k: "fokus", v: "Web & Keamanan Siber" },
            ].map((row) => (
              <div key={row.k} className="border border-ink/15 bg-paper px-3 py-3">
                <p className="text-[10px] uppercase tracking-widest text-ink-soft/70">
                  {row.k}
                </p>
                <p className="mt-1 text-ink">{row.v}</p>
              </div>
            ))}
          </div>

          <p className="text-sm text-ink-soft">
            Bahasa: Indonesia (native) · English (basic)
          </p>
        </div>
      </div>
    </section>
  );
}
