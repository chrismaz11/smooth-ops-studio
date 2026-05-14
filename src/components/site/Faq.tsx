import { useState } from "react";
import { Reveal } from "./Reveal";

const faqs = [
  {
    q: "What tools do you work with?",
    a: "Whatever you already pay for. Common stacks: Google Workspace, Microsoft 365, Slack, Notion, Airtable, HubSpot, Pipedrive, QuickBooks, Stripe, Calendly, Zapier, Make, n8n, and custom APIs. If a tool has an API or webhook, we can usually wire it.",
  },
  {
    q: "How long does it take?",
    a: "Most first workflows ship in 1–3 weeks from kickoff. Larger, multi-step systems run 4–8 weeks. We work in short iterations—you see real progress every few days.",
  },
  {
    q: "Do you maintain it?",
    a: "Optional. We offer a light monthly retainer for monitoring, tweaks, and small additions. Many clients run things themselves after handoff—our documentation is built for that.",
  },
  {
    q: "What if our process changes?",
    a: "It will, and that's fine. We design workflows in modular pieces with plain-English logic, so swapping a tool or adjusting a step doesn't mean rebuilding the whole thing.",
  },
  {
    q: "Is this secure?",
    a: "Yes. We use least-privilege credentials, scoped API keys, and audit logs. Sensitive data stays in your existing systems—we don't create a new place for it to live unless you want one.",
  },
  {
    q: "How does pricing work?",
    a: "Simple and transparent. Each service pack has a one-time setup fee ($299–$499) that covers build and launch, plus a monthly subscription ($199–$299/mo) to keep it running. Packs that send automated SMS or emails include cloud hosting in the monthly fee — no separate server bills. We send a fixed quote after your free audit so you know exactly what you're getting before you commit.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="py-24 lg:py-32 border-t hairline">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-12">
          <Reveal className="lg:col-span-4">
            <div className="text-xs tracking-[0.18em] uppercase text-muted-foreground">FAQ</div>
            <h2 className="mt-4 font-display text-4xl lg:text-5xl text-charcoal leading-[1.05]">
              Questions, <span className="italic text-teal-deep">answered plainly.</span>
            </h2>
            <p className="mt-5 text-charcoal/70 max-w-sm">
              If yours isn't here, ask in the audit—it's free and you'll get a real answer.
            </p>
          </Reveal>
          <div className="lg:col-span-8 divide-y divide-border border-y hairline">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <div key={f.q}>
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="w-full flex items-center justify-between gap-6 py-6 text-left"
                  >
                    <span className="font-display text-lg lg:text-xl text-charcoal">{f.q}</span>
                    <span className={`shrink-0 h-8 w-8 rounded-full border hairline inline-flex items-center justify-center transition-transform ${isOpen ? "rotate-45 bg-charcoal text-porcelain border-charcoal" : ""}`}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12h14"/></svg>
                    </span>
                  </button>
                  <div className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr] pb-6" : "grid-rows-[0fr]"}`}>
                    <div className="overflow-hidden">
                      <p className="text-charcoal/75 max-w-2xl leading-relaxed">{f.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
