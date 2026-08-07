import { profile } from "@/lib/data";

export default function Contact() {
  return (
    <section id="contact" className="bg-ink text-paper">
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-24">
        <span className="font-mono text-xs uppercase tracking-widest text-mustard">
          05 — Kontak
        </span>
        <h2 className="mt-2 max-w-xl font-display text-3xl leading-tight sm:text-5xl">
          Ada proyek atau posisi magang yang cocok?
        </h2>
        <p className="mt-4 max-w-md text-[15px] leading-relaxed text-paper/70">
          Terbuka untuk kerja, magang, maupun kolaborasi seputar web
          development dan cyber security.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="tag-sticker bg-mustard px-5 py-2.5 font-mono text-[13px] font-semibold text-ink"
          >
            {profile.email}
          </a>
          <a
            href={`https://wa.me/62${profile.phone.slice(1)}`}
            className="tag-sticker bg-paper px-5 py-2.5 font-mono text-[13px] font-semibold text-ink"
          >
            WA: {profile.phone}
          </a>
        </div>

        <p className="mt-10 font-mono text-[12px] text-paper/50">
          © 2026 Kelvin · {profile.location}
        </p>
      </div>
    </section>
  );
}
