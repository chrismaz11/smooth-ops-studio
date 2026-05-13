import { Reveal } from "./Reveal";

const flows = [
  {
    title: "Lead intake",
    before: "Web form emails get lost in an inbox; follow-ups happen days later.",
    after: "Form → CRM record with owner → 24h follow-up reminder → weekly digest.",
    chips: ["Form", "CRM", "Reminder"],
  },
  {
    title: "Invoices & receipts",
    before: "Bills sit in inboxes; bookkeeping is a Sunday-night scramble.",
    after: "Email attachment → renamed PDF → routed to the right folder → Slack ping.",
    chips: ["Email", "Drive", "Slack"],
  },
  {
    title: "Customer onboarding",
    before: "Each onboarding is rebuilt from memory; steps get skipped.",
    after: "Signed contract → checklist created → tasks assigned → handoff email sent.",
    chips: ["Docs", "Tasks", "Email"],
  },
  {
    title: "Scheduling",
    before: "Manual confirmations and no-shows eat hours every week.",
    after: "Booking → confirmation → 24h + 1h reminders → status update on completion.",
    chips: ["Calendar", "SMS", "CRM"],
  },
  {
    title: "Reporting",
    before: "Numbers live in five tabs; nobody opens the spreadsheet.",
    after: "Daily pulls → cleaned dataset → Monday summary in your inbox + dashboard.",
    chips: ["Sheets", "Email", "Dashboard"],
  },
  {
    title: "Internal requests",
    before: "Time-off, expenses, and approvals chase each other in DMs.",
    after: "Form submit → routed to approver → logged → notified back to requester.",
    chips: ["Form", "Approvals", "Log"],
  },
];

export function Automate() {
  return (
    <section id="automate" className="py-24 lg:py-32 border-t hairline">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="flex items-end justify-between gap-8 flex-wrap">
            <div>
              <div className="text-xs tracking-[0.18em] uppercase text-muted-foreground">What we automate</div>
              <h2 className="mt-4 font-display text-4xl lg:text-5xl text-charcoal leading-[1.05] max-w-2xl">
                Concrete workflows. <span className="italic text-teal-deep">Real before & after.</span>
              </h2>
            </div>
            <p className="text-charcoal/70 max-w-sm">
              These are the projects we ship most often. Every one is tailored—not a template.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {flows.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 80}>
              <article className="group h-full rounded-2xl border hairline bg-card p-6 transition-all hover:-translate-y-0.5 hover:shadow-[var(--shadow-lift)]">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-xl text-charcoal">{f.title}</h3>
                  <div className="flex gap-1.5">
                    {f.chips.map((c) => (
                      <span key={c} className="text-[0.65rem] tracking-wide uppercase rounded-full border hairline px-2 py-0.5 text-muted-foreground">
                        {c}
                      </span>
                    ))}
                  </div>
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
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
