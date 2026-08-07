const links = [
  { href: "#about", label: "about" },
  { href: "#skills", label: "skills" },
  { href: "#projects", label: "projects" },
  { href: "#achievements", label: "achievements" },
  { href: "#contact", label: "contact" },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b-2 border-ink bg-cream/90 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3 sm:px-8">
        <a
          href="#top"
          className="font-mono text-sm font-medium tracking-tight text-ink"
        >
          kelvin@developer<span className="text-rust">:~$</span>
        </a>
        <ul className="hidden gap-6 font-mono text-[13px] text-ink-soft sm:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="transition-colors hover:text-rust"
              >
                ./{l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="tag-sticker bg-mustard px-3 py-1.5 font-mono text-[12px] font-semibold text-ink sm:hidden"
        >
          contact
        </a>
        <a
          href="mailto:nivlzk050306@gmail.com"
          className="tag-sticker hidden bg-mustard px-3 py-1.5 font-mono text-[12px] font-semibold text-ink sm:inline-flex"
        >
          say hi ✉
        </a>
      </nav>
    </header>
  );
}
