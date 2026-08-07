import Image from "next/image";
import TerminalBoot from "./TerminalBoot";
import { profile } from "@/lib/data";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b-2 border-ink">
      {/* washi-tape corner accents */}
      <div className="pointer-events-none absolute -left-10 top-10 h-24 w-40 -rotate-12 bg-mustard/40 sm:block hidden" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-28 w-52 rotate-6 bg-pine/20 sm:block hidden" />

      <div className="mx-auto grid max-w-5xl gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="order-2 lg:order-1">
          <p className="mb-4 inline-block border-2 border-ink bg-paper px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-ink-soft">
            Batam, Kepulauan Riau · Open to work
          </p>
          <h1 className="font-display text-[13vw] leading-[0.92] tracking-tight text-ink sm:text-6xl lg:text-7xl">
            Kelvin
          </h1>
          <p className="mt-3 max-w-lg font-display text-xl leading-tight text-rust sm:text-2xl">
            Web Developer &amp; Cyber Security Enthusiast
          </p>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-ink-soft sm:text-base">
            {profile.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="tag-sticker bg-ink px-5 py-2.5 font-mono text-[13px] font-semibold text-paper"
            >
              lihat proyek →
            </a>
            <a
              href="#contact"
              className="tag-sticker bg-paper px-5 py-2.5 font-mono text-[13px] font-semibold text-ink"
            >
              hubungi saya
            </a>
          </div>

          <div className="mt-10 hidden lg:block">
            <TerminalBoot />
          </div>
        </div>

        <div className="order-1 flex flex-col items-center gap-6 lg:order-2">
          <div className="crt-frame relative w-full max-w-[320px] rotate-1 bg-paper p-3">
            <div className="relative aspect-[4/5] w-full overflow-hidden border border-ink/60">
              <Image
                src="/profile.jpg"
                alt="Foto Kelvin memegang kamera vintage di depan rak berisi poster retro"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 320px"
                className="object-cover"
              />
            </div>
            <p className="mt-3 text-center font-mono text-[11px] uppercase tracking-widest text-ink-soft">
              kelvin — 2026
            </p>
          </div>
          <div className="block lg:hidden">
            <TerminalBoot />
          </div>
        </div>
      </div>
    </section>
  );
}
