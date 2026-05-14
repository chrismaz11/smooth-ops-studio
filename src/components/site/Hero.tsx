import { Reveal } from "./Reveal";

export function Hero() {
  return (
    <section id="home" className="relative pt-32 lg:pt-40 pb-20 lg:pb-28 overflow-hidden">
      <div className="grain absolute inset-0" />
      <div className="mx-auto max-w-7xl px-6 lg:px-10 relative">
        <Reveal>
          <div className="inline-flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-muted-foreground">
            <span className="h-px w-8 bg-charcoal/30" />
            LakeEdge Labs · Workflow Studio
          </div>
        </Reveal>

        <Reveal delay={80}>
          <h1 className="mt-6 font-display text-[clamp(2.6rem,6.4vw,5.5rem)] leading-[1.02] tracking-tight text-charcoal max-w-5xl">
            You started a business.
            <br />
            <span className="italic text-teal-deep">Not a spreadsheet empire.</span>
          </h1>
        </Reveal>

        <Reveal delay={160}>
          <p className="mt-7 max-w-2xl text-lg text-charcoal/75 leading-relaxed">
            LakeEdge Labs automates bookings, reminders, and follow-up sequences for new Chicago
            businesses — one-week setup, ready before your first rush.
          </p>
        </Reveal>

        <Reveal delay={240}>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-teal-deep text-porcelain px-6 py-3.5 text-[0.95rem] hover:bg-charcoal transition-colors shadow-[var(--shadow-lift)]"
            >
              Book a free workflow audit
              <svg className="transition-transform group-hover:translate-x-0.5" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
            </a>
            <a
              href="#automate"
              className="inline-flex items-center gap-2 rounded-full border hairline px-6 py-3.5 text-[0.95rem] text-charcoal hover:bg-charcoal/5 transition-colors"
            >
              See automation examples
            </a>
          </div>
        </Reveal>

        <Reveal delay={340}>
          <div className="mt-8 flex items-center gap-2 text-sm text-muted-foreground">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-teal-deep"><path d="M20 6L9 17l-5-5"/></svg>
            Clear documentation. Secure by default. Built to last.
          </div>
        </Reveal>

        {/* Decorative workflow diagram */}
        <Reveal delay={420}>
          <div className="mt-20 lg:mt-24 relative">
            <div className="absolute -inset-x-6 -inset-y-8 rounded-[2rem] bg-gradient-to-b from-white to-transparent border hairline" />
            <div className="relative rounded-[1.6rem] bg-card border hairline p-8 lg:p-10 shadow-[var(--shadow-soft)]">
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-stretch">
                {[
                  { t: "Customer books", s: "Online form" },
                  { t: "Confirm", s: "SMS sent instantly" },
                  { t: "Remind", s: "24h + 2h before" },
                  { t: "Complete", s: "Review requested" },
                  { t: "Logged", s: "Weekly digest" },
                ].map((n, i) => (
                  <div key={n.t} className="relative">
                    <div className="rounded-xl border hairline bg-background/60 p-4 h-full">
                      <div className="text-[0.7rem] tracking-widest uppercase text-muted-foreground">
                        Step {i + 1}
                      </div>
                      <div className="mt-2 font-display text-lg text-charcoal">{n.t}</div>
                      <div className="text-sm text-muted-foreground mt-0.5">{n.s}</div>
                    </div>
                    {i < 4 && (
                      <div className="hidden md:flex absolute top-1/2 -right-3 -translate-y-1/2 h-px w-6 bg-charcoal/20 items-center">
                        <span className="ml-auto h-1.5 w-1.5 rounded-full bg-teal" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <div className="mt-6 flex items-center justify-between text-xs text-muted-foreground">
                <span>Example: Booking → SMS confirm → reminders → review</span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-teal animate-pulse" />
                  Live workflow
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
