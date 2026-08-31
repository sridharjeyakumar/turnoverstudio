import Container from "@/components/Container";
import Card from "@/components/Card";
import { UsersIcon, FlaskIcon, TrendingUpIcon } from "@/components/icons";

const REASONS = [
  {
    icon: UsersIcon,
    title: "One accountable team",
    description: "No coordination tax between separate vendors. We own the result end to end."
  },
  {
    icon: FlaskIcon,
    title: "Strategy + execution",
    description: "We don't hand over a deck and leave. We build it and run it."
  },
  {
    icon: TrendingUpIcon,
    title: "Both sides of your P&L",
    description: "We cut the waste and grow the revenue that's profitable growth."
  }
];

export default function WhyDifferent() {
  return (
    <section className="py-10" id="why-us">
      <Container className="text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand">
          Why we&apos;re different
        </p>
        <h2 className="mx-auto mt-2 max-w-3xl text-4xl font-extrabold leading-tight text-slate-950">
          Most firms do only marketing or only consulting.
          <br />
          We do <span className="text-brand">both</span> and we{" "}
          <span className="text-brand">execute</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-slate-500">
          One accountable team working both sides of your P&amp;L instead of a
          consultant and an agency who never speak.
        </p>

        <div className="mx-auto mt-16 grid max-w-4xl gap-6 sm:grid-cols-3">
          {REASONS.map((reason) => (
            <Card
              key={reason.title}
              className="relative flex min-h-[260px] flex-col items-center px-5 pb-7 pt-12"
            >
              <span className="absolute -top-7 left-1/2 flex h-14 w-14 -translate-x-1/2 items-center justify-center rounded-2xl bg-brand text-white shadow-lg">
                <reason.icon />
              </span>
              <h3 className="text-base font-bold text-slate-950">{reason.title}</h3>
              <p className="mt-2 text-sm text-slate-500">{reason.description}</p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
