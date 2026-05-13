import { Reveal } from "./Reveal";

const steps = [
  {
    n: "01",
    t: "Map",
    sub: "15–30 min workflow audit",
    d: "We sit with your process, not just your wishlist. We diagram the real flow—where time leaks, where errors happen, what's worth automating first.",
  },
  {
    n: "02",
    t: "Build",
    sub: "Fast iterations, real integrations",
    d: "We connect the tools you already pay for. You see working pieces in days, not months, with a short loop for feedback as we go.",
  },
  {
    n: "03",
    t: "Launch & improve",
    sub: "Monitoring, tweaks, optional maintenance",
    d: "We hand it off with documentation and a recorded walkthrough. Keep us on a light retainer or take it from here—your call.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="py-24 lg:py-32 border-t hairline bg-charcoal text-porcelain relative overflow-hidden">
      <div className="grain absolute inset-0" />
      <div className="mx-auto max-w-7xl px-6 lg:px-10 relative">
        <Reveal>
          <div className="text-xs tracking-[0.18em] uppercase text-porcelain/60">How it works</div>
          <h2 className="mt-4 font-display text-4xl lg:text-5xl leading-[1.05] max-w-3xl">
            Three steps. <span className="italic text-teal">No mystery.</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid md:grid-cols-3 gap-px bg-porcelain/10 rounded-2xl overflow-hidden border border-porcelain/10">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 100} className="bg-charcoal p-8 lg:p-10">
              <div className="flex items-baseline gap-4">
                <span className="font-display text-5xl text-teal">{s.n}</span>
                <div>
                  <div className="font-display text-2xl">{s.t}</div>
                  <div className="text-sm text-porcelain/60">{s.sub}</div>
                </div>
              </div>
              <p className="mt-6 text-porcelain/80 leading-relaxed">{s.d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
