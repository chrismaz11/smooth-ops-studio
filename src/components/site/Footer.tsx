import { useEffect, useState } from "react";

const EMAIL = ["lakeedgelabs", "zohomail.com"].join("@");

export function Footer() {
  const year = new Date().getFullYear();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <footer className="border-t hairline bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-12 grid md:grid-cols-3 gap-8 items-start">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="relative inline-flex h-7 w-7 items-center justify-center">
              <span className="absolute inset-0 rounded-md bg-charcoal" />
              <span className="absolute inset-[3px] rounded-[4px] border border-teal/70" />
              <span className="relative h-1 w-1 rounded-full bg-teal" />
            </span>
            <span className="font-display text-lg text-charcoal">LakeEdge Labs</span>
          </div>
          <p className="mt-4 text-sm text-charcoal/65 max-w-xs">
            A workflow studio for small businesses. Custom automation, built to last.
          </p>
        </div>
        <div className="text-sm">
          <div className="text-xs tracking-[0.18em] uppercase text-muted-foreground">Contact</div>
          <a href={`mailto:${EMAIL}`} className="mt-3 inline-block text-charcoal link-underline">
            {EMAIL}
          </a>
        </div>
        <div className="text-sm md:text-right text-charcoal/60 flex flex-col gap-2 md:items-end">
          <div>© {year} LakeEdge Labs. All rights reserved.</div>
          <div className="flex gap-4 text-xs text-charcoal/45">
            <a href="/privacy" className="link-underline hover:text-charcoal transition-colors">Privacy Policy</a>
            <a href="/terms" className="link-underline hover:text-charcoal transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>

      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 z-50 h-10 w-10 rounded-full bg-charcoal text-porcelain shadow-lg flex items-center justify-center hover:bg-ink transition-colors"
          aria-label="Back to top"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 15l7-7 7 7"/></svg>
        </button>
      )}
    </footer>
  );
}
