import { Reveal } from "./Reveal";

const flows = [
  {
    title: "Restaurant & Food",
    pack: "Booking & Review Pack",
    before: "Reservations by phone, no-shows tank service, reviews never get asked for.",
    after: "Online booking → SMS confirmation → 24h + 2h reminders → post-visit review request.",
    chips: ["Booking", "SMS", "Reviews"],
    setup: 499,
    monthly: 299,
    cloud: true,
  },
  {
    title: "Salon & Beauty",
    pack: "Booking & Retention Pack",
    before: "Phone-only booking, clients don't rebook, no-shows waste valuable slots.",
    after: "24/7 online booking → reminders → post-visit follow-up → re-booking nudge at 4 weeks.",
    chips: ["Booking", "SMS", "Retention"],
    setup: 299,
    monthly: 199,
    cloud: true,
  },
  {
    title: "Contractor",
    pack: "Quote & Invoice Pack",
    before: "Quotes emailed by hand, follow-up forgotten, invoices rebuilt from receipts.",
    after: "Quote form → auto-deliver → 3-day follow-up sequence → invoice on job complete.",
    chips: ["Quotes", "Follow-up", "Invoices"],
    setup: 499,
    monthly: 299,
    cloud: true,
  },
  {
    title: "Healthcare & Dental",
    pack: "Appointment & Intake Pack",
    before: "Phone scheduling, paper intake forms, high no-show rate, manual reminders.",
    after: "Online scheduling → digital intake forms → appointment reminders → post-visit follow-up.",
    chips: ["Scheduling", "Intake", "Reminders"],
    setup: 499,
    monthly: 299,
    cloud: true,
  },
  {
    title: "Fitness & Studios",
    pack: "Class & Retention Pack",
    before: "Manual class signups, payments chased by hand, inactive members quietly leave.",
    after: "Online class booking → payment collection → re-engagement for inactive members.",
    chips: ["Classes", "Payments", "Retention"],
    setup: 299,
    monthly: 199,
    cloud: true,
  },
  {
    title: "Professional Services",
    pack: "Lead & Proposal Pack",
    before: "Leads sit in email, proposals go unanswered, pipeline lives in a spreadsheet.",
    after: "Lead capture → CRM record → proposal sent → 3-day follow-up → close tracked.",
    chips: ["CRM", "Proposals", "Follow-up"],
    setup: 499,
    monthly: 299,
    cloud: true,
  },
];

export function Automate() {
  return (
    <section id="automate" className="py-24 lg:py-32 border-t hairline">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="flex items-end justify-between gap-8 flex-wrap">
            <div>
              <div className="text-xs tracking-[0.18em] uppercase text-muted-foreground">Service packs</div>
              <h2 className="mt-4 font-display text-4xl lg:text-5xl text-charcoal leading-[1.05] max-w-2xl">
                Built for your industry. <span className="italic text-teal-deep">Live in one week.</span>
              </h2>
            </div>
            <p className="text-charcoal/70 max-w-sm">
              Every pack is tailored to your business — not a template. Setup fee covers build & launch; monthly keeps it running.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {flows.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 80}>
              <article className="group h-full rounded-2xl border hairline bg-card p-6 transition-all hover:-translate-y-0.5 hover:shadow-[var(--shadow-lift)] flex flex-col">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-xl text-charcoal">{f.title}</h3>
                      <p className="text-xs text-muted-foreground mt-0.5">{f.pack}</p>
                    </div>
                    {f.cloud && (
                      <span className="shrink-0 text-[0.6rem] tracking-wide uppercase rounded-full bg-teal/10 text-teal-deep border border-teal/20 px-2 py-0.5">
                        Cloud hosted
                      </span>
                    )}
                  </div>
                  <div className="mt-5 space-y-3 text-sm">
                    <div className="flex gap-3">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-charcoal/40 shrink-0" />
                      <p className="text-charcoal/65"><span className="text-charcoal/90 font-medium">Before · </span>{f.before}</p>
                    </div>
                    <div className="flex gap-3">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-teal shrink-0" />
                      <p className="text-charcoal/85"><span className="text-teal-deep font-medium">After · </span>{f.after}</p>
                    </div>
                  </div>
                </div>
                <div className="mt-6 pt-4 border-t hairline flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex gap-1.5">
                    {f.chips.map((c) => (
                      <span key={c} className="text-[0.6rem] tracking-wide uppercase rounded-full border hairline px-2 py-0.5 text-muted-foreground">
                        {c}
                      </span>
                    ))}
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-muted-foreground">${f.setup} setup · </span>
                    <span className="text-sm font-medium text-charcoal">${f.monthly}/mo</span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
