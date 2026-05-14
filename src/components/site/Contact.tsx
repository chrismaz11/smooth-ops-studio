import { useState } from "react";
import { Reveal } from "./Reveal";

const EMAIL = ["lakeedgelabs", "zohomail.com"].join("@");

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const data = new FormData(form);
    const entries: Record<string, string> = {};
    data.forEach((v, k) => { entries[k] = v.toString(); });
    try {
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(entries).toString(),
      });
      if (res.ok || res.status === 303) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="py-24 lg:py-32 border-t hairline bg-charcoal text-porcelain relative overflow-hidden">
      <div className="grain absolute inset-0" />
      <div className="mx-auto max-w-7xl px-6 lg:px-10 relative grid lg:grid-cols-12 gap-12">
        <Reveal className="lg:col-span-5">
          <div className="text-xs tracking-[0.18em] uppercase text-porcelain/60">Contact</div>
          <h2 className="mt-4 font-display text-4xl lg:text-5xl leading-[1.05]">
            Tell us what's eating <span className="italic text-teal">your week.</span>
          </h2>
          <p className="mt-5 text-porcelain/75 max-w-md">
            Free 30-minute workflow audit. We'll map one process and tell you—honestly—whether it's worth automating.
          </p>
          <div className="mt-10 space-y-3 text-sm text-porcelain/80">
            <div className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-teal" />
              <a href={`mailto:${EMAIL}`} className="link-underline">{EMAIL}</a>
            </div>
            <div className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-copper" />
              Replies within 1 business day
            </div>
          </div>
        </Reveal>

        <Reveal className="lg:col-span-7" delay={120}>
          {status === "sent" ? (
            <div className="rounded-3xl bg-porcelain/5 border border-porcelain/10 p-6 lg:p-8 backdrop-blur-sm flex flex-col items-center justify-center min-h-[320px] text-center gap-4">
              <span className="h-12 w-12 rounded-full bg-teal/20 flex items-center justify-center">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-teal"><path d="M20 6L9 17l-5-5"/></svg>
              </span>
              <h3 className="font-display text-2xl">Got it — talk soon.</h3>
              <p className="text-porcelain/60 max-w-xs">We'll review your message and reply within one business day.</p>
            </div>
          ) : (
            <form
              name="contact"
              method="POST"
              data-netlify="true"
              onSubmit={handleSubmit}
              className="rounded-3xl bg-porcelain/5 border border-porcelain/10 p-6 lg:p-8 backdrop-blur-sm"
            >
              <input type="hidden" name="form-name" value="contact" />
              <div className="grid sm:grid-cols-2 gap-5">
                <Field label="Name" name="name" placeholder="Your name" required />
                <Field label="Email" name="email" type="email" placeholder="you@company.com" required />
                <Field label="Business type" name="biz" placeholder="e.g. trades, agency, clinic" className="sm:col-span-2" />
                <div className="sm:col-span-2">
                  <label className="text-xs tracking-widest uppercase text-porcelain/60">What do you want to automate first?</label>
                  <textarea
                    name="goal"
                    required
                    rows={4}
                    placeholder="One process. The one that costs you the most time."
                    className="mt-2 w-full bg-transparent border-b border-porcelain/20 focus:border-teal outline-none py-2 text-porcelain placeholder:text-porcelain/30 resize-none"
                  />
                </div>
              </div>
              <div className="mt-8 flex items-center justify-between gap-4 flex-wrap">
                <p className="text-xs text-porcelain/50 max-w-xs">
                  We'll never share your details. One real human reads every message.
                </p>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex items-center gap-2 rounded-full bg-teal text-charcoal px-6 py-3 text-sm font-medium hover:bg-porcelain transition-colors disabled:opacity-60"
                >
                  {status === "sending" ? "Sending…" : "Send"}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
                </button>
              </div>
              {status === "error" && (
                <p className="mt-3 text-xs text-red-400">Something went wrong — email us directly at {EMAIL}.</p>
              )}
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text", placeholder, required, className = "" }: { label: string; name: string; type?: string; placeholder?: string; required?: boolean; className?: string }) {
  return (
    <div className={className}>
      <label className="text-xs tracking-widest uppercase text-porcelain/60">{label}</label>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="mt-2 w-full bg-transparent border-b border-porcelain/20 focus:border-teal outline-none py-2 text-porcelain placeholder:text-porcelain/30"
      />
    </div>
  );
}
