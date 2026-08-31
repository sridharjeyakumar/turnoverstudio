import Container from "@/components/Container";

const PATHS = [
  "I need more customers & sales",
  "I need a standout ad or more reach",
  "We're losing money or inefficient",
  "We're launching something new",
  "We handle sensitive data / compliance",
  "We're ready to transform & scale"
];

export default function WhatBringsYouHere() {
  return (
    <section className="py-10">
      <Container>
        <div className="rounded-3xl bg-brand p-8 md:p-14">
          <span className="inline-block rounded-full bg-white/90 px-3 py-1 text-xs font-bold uppercase tracking-wide text-slate-900">
            Start here
          </span>

          <div className="mt-4 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <h2 className="text-4xl font-extrabold text-white">
              What Brings You Here?
            </h2>
            <p className="max-w-sm text-white/90 md:text-right">
              Tell us where your business is right now, and we&apos;ll point
              you to the right place. Or just explore everything.
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {PATHS.map((path) => (
              <button
                key={path}
                type="button"
                className="rounded-full border border-white/40 px-6 py-4 text-center text-sm font-medium text-white transition-colors hover:bg-white/10"
              >
                {path}
              </button>
            ))}
          </div>

          <div className="mt-4 flex justify-center">
            <button
              type="button"
              className="rounded-full bg-slate-950 px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
            >
              Just exploring — show me everything
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
