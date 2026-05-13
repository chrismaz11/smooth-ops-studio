import { Reveal } from "./Reveal";

const items = [
  {
    t: "Built for real operations",
    d: "We design for the messy middle of your day—not for a demo. If a step matters, it's automated; if it doesn't, we cut it.",
    icon: (
      <path d="M3 12l3-3 4 4 8-8 3 3M3 21h18" />
    ),
  },
  {
    t: "Clean handoff + documentation",
    d: "You get diagrams, written runbooks, and a recorded walkthrough. Anyone on your team can take it from here.",
    icon: <path d="M4 4h12l4 4v12H4zM14 4v6h6M8 14h8M8 18h5" />,
  },
  {
    t: "Automation you can maintain",
    d: "Modular pieces, plain-English logic, no black boxes. Change a vendor or a process without rebuilding the world.",
    icon: <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />,
  },
  {
    t: "Security-minded approach",
    d: "Least-privilege credentials, audit logs, and clear data boundaries. We treat your operations data like our own.",
    icon: <path d="M12 3l8 4v6c0 5-3.5 7.5-8 8-4.5-.5-8-3-8-8V7z" />,
  },
];

export function Credibility() {
  return (
    <section className="py-24 lg:py-32 border-t hairline">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <div className="text-xs tracking-[0.18em] uppercase text-muted-foreground">Why teams trust us</div>
            <h2 className="mt-4 font-display text-4xl lg:text-5xl text-charcoal leading-[1.05]">
              A small studio that ships <span className="italic text-teal-deep">durable</span> automations.
            </h2>
            <p className="mt-5 text-charcoal/70 max-w-md">
              No agency middle layer. You work directly with the people building your workflows.
            </p>
          </Reveal>
          <div className="lg:col-span-8 grid sm:grid-cols-2 gap-px bg-border rounded-2xl overflow-hidden border hairline">
            {items.map((it, i) => (
              <Reveal key={it.t} delay={i * 80} className="bg-card p-7 hover:bg-background transition-colors">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="text-teal-deep">
                  {it.icon}
                </svg>
                <h3 className="mt-4 font-display text-xl text-charcoal">{it.t}</h3>
                <p className="mt-2 text-[0.95rem] text-charcoal/70 leading-relaxed">{it.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
