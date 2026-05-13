import { Reveal } from "./Reveal";

const metrics = [
  { k: "5–10 hrs", l: "saved per week, typical", note: "Across the team, not one person." },
  { k: "Fewer", l: "dropped handoffs", note: "Owners, deadlines, and statuses are explicit." },
  { k: "Faster", l: "turnaround, clearer ownership", note: "Customers feel it. So does your team." },
];

export function Results() {
  return (
    <section id="results" className="py-24 lg:py-32 border-t hairline">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="text-xs tracking-[0.18em] uppercase text-muted-foreground">Results</div>
          <h2 className="mt-4 font-display text-4xl lg:text-5xl text-charcoal leading-[1.05] max-w-3xl">
            Believable outcomes, not <span className="italic text-teal-deep">vanity metrics.</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid md:grid-cols-3 gap-5">
          {metrics.map((m, i) => (
            <Reveal key={m.l} delay={i * 90}>
              <div className="rounded-2xl border hairline bg-card p-8 h-full">
                <div className="font-display text-5xl lg:text-6xl text-charcoal">{m.k}</div>
                <div className="mt-2 text-charcoal/85">{m.l}</div>
                <div className="mt-4 text-sm text-muted-foreground border-t hairline pt-4">{m.note}</div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Mini case study */}
        <Reveal>
          <div className="mt-16 rounded-3xl border hairline bg-card overflow-hidden">
            <div className="grid lg:grid-cols-12">
              <div className="lg:col-span-5 p-8 lg:p-12 bg-secondary/60 border-b lg:border-b-0 lg:border-r hairline">
                <div className="text-xs tracking-[0.18em] uppercase text-muted-foreground">Case study · Specialty contractor</div>
                <h3 className="mt-4 font-display text-3xl text-charcoal leading-tight">
                  From inbox chaos to a one-page weekly view.
                </h3>
                <p className="mt-4 text-charcoal/70">
                  A 12-person trades business juggling quotes, scheduling, and invoices across three inboxes and a shared spreadsheet.
                </p>
              </div>
              <div className="lg:col-span-7 p-8 lg:p-12 grid sm:grid-cols-3 gap-6">
                {[
                  { h: "Before", b: "Quotes lived in email. Scheduling lived in heads. Invoices were rebuilt from receipts every Friday night." },
                  { h: "Built", b: "Quote form → CRM record → calendar block → invoice draft on completion → folder routed by client." },
                  { h: "Result", b: "~7 hours/week back to the owner. Quote-to-invoice cycle dropped from 9 days to 2." },
                ].map((c) => (
                  <div key={c.h}>
                    <div className="text-[0.7rem] tracking-widest uppercase text-teal-deep">{c.h}</div>
                    <p className="mt-2 text-sm text-charcoal/80 leading-relaxed">{c.b}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
