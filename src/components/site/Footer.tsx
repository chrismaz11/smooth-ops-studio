export function Footer() {
  const year = new Date().getFullYear();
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
          <a href="mailto:lakeedgelabs@zohomail.com" className="mt-3 inline-block text-charcoal link-underline">
            lakeedgelabs@zohomail.com
          </a>
        </div>
        <div className="text-sm md:text-right text-charcoal/60">
          © {year} LakeEdge Labs. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
