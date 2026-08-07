import { skillGroups } from "@/lib/data";

const accents = ["bg-mustard", "bg-rust text-paper", "bg-pine text-paper"];

export default function Skills() {
  return (
    <section id="skills" className="border-b-2 border-ink">
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-20">
        <span className="font-mono text-xs uppercase tracking-widest text-rust">
          02 — Skills
        </span>
        <h2 className="mt-2 max-w-lg font-display text-3xl leading-tight text-ink sm:text-4xl">
          Pisau Bisa Tumpul, Makannya Harus Di Asah Terus
        </h2>
        <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-ink-soft">
          Berikut skill yang saya kuasai, baik dari sisi pengembangan website maupun keamanan siber. 
          Saya selalu berusaha untuk terus mengasah kemampuan dan terus belajar.

        </p>

        <div className="mt-10 space-y-8">
          {skillGroups.map((group, gi) => (
            <div key={group.label}>
              <h3 className="mb-3 font-mono text-[13px] font-semibold uppercase tracking-wide text-ink">
                {group.label}
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className={`tag-sticker px-3 py-1.5 font-mono text-[12.5px] font-medium text-ink ${accents[gi % accents.length]}`}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
