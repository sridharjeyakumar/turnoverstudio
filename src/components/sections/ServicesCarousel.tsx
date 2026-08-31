import Container from "@/components/Container";
import { ChevronLeftIcon, ChevronRightIcon, PieChartIcon } from "@/components/icons";

const SERVICE_CARDS = [
  {
    title: "Creator Studio",
    description: "Influencer marketing, strategist and executed end to end tied to real sales",
    tag: "For: D2C, consumer & real estate"
  },
  {
    title: "Consulting",
    description: "Strategic turnarounds and operational efficiency for high-growth firms.",
    tag: "For: enterprise & scale-ups"
  },
  {
    title: "Strategy & Creative",
    description: "Cross-functional execution blending strategic rigor with creative output.",
    tag: "For: fast-growing brands"
  }
];

export default function ServicesCarousel() {
  return (
    <section className="py-10" id="services">
      <Container className="text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand">
          What we do
        </p>
        <h2 className="mt-2 text-4xl font-extrabold text-slate-950">
          Pick the service you need
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-slate-500">
          Every service stands on its own. Need just one thing? Perfect. Want
          more working together? That&apos;s where the Engines come in.
        </p>

        <div className="mt-10 flex flex-col items-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand text-white">
            <PieChartIcon />
          </span>
          <h3 className="mt-4 text-2xl font-bold text-slate-950">Marketing</h3>
          <p className="mt-1 text-slate-500">grow the top line (revenue &amp; demand)</p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {SERVICE_CARDS.map((card) => (
            <div
              key={card.title}
              className="flex flex-col justify-between rounded-2xl bg-gradient-to-b from-slate-700 to-slate-950 p-6 text-left"
              style={{ minHeight: "340px" }}
            >
              <div>
                <h4 className="text-xl font-bold text-white">{card.title}</h4>
                <p className="mt-2 text-sm text-slate-300">{card.description}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-brand">
                  {card.tag}
                </p>
                <button
                  type="button"
                  className="mt-4 rounded-full bg-white px-5 py-2 text-sm font-semibold text-slate-900"
                >
                  Learn more
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            type="button"
            aria-label="Previous"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 text-slate-600 hover:bg-slate-50"
          >
            <ChevronLeftIcon />
          </button>
          <span className="text-sm font-semibold text-slate-500">03/04</span>
          <button
            type="button"
            aria-label="Next"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-950 text-white"
          >
            <ChevronRightIcon />
          </button>
        </div>
      </Container>
    </section>
  );
}
