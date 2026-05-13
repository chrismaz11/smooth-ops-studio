import { useEffect, useState } from "react";

const links = [
  { href: "#home", label: "Home" },
  { href: "#automate", label: "What we automate" },
  { href: "#how", label: "How it works" },
  { href: "#results", label: "Results" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all ${
        scrolled ? "backdrop-blur-md bg-background/75 border-b hairline" : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10 h-16 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2.5 group">
          <span className="relative inline-flex h-7 w-7 items-center justify-center">
            <span className="absolute inset-0 rounded-md bg-charcoal" />
            <span className="absolute inset-[3px] rounded-[4px] border border-teal/70" />
            <span className="relative h-1 w-1 rounded-full bg-teal" />
          </span>
          <span className="font-display text-[1.05rem] tracking-tight text-charcoal">
            LakeEdge <span className="text-muted-foreground">Labs</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-7 text-sm text-charcoal/80">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="link-underline hover:text-charcoal transition-colors">
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="hidden md:inline-flex items-center gap-2 rounded-full bg-charcoal text-porcelain px-4 py-2 text-sm hover:bg-ink transition-colors"
        >
          Book an audit
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
        </a>

        <button
          className="md:hidden h-9 w-9 inline-flex items-center justify-center rounded-md border hairline"
          onClick={() => setOpen((o) => !o)}
          aria-label="Menu"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M6 6l12 12M18 6L6 18"/> : <path d="M4 7h16M4 12h16M4 17h16"/>}
          </svg>
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t hairline bg-background/95 backdrop-blur">
          <div className="px-6 py-4 flex flex-col gap-3">
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-1 text-charcoal">
                {l.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)} className="mt-2 inline-flex items-center justify-center rounded-full bg-charcoal text-porcelain px-4 py-2 text-sm">
              Book an audit
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
