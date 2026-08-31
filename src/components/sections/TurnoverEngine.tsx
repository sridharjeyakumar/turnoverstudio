import Container from "@/components/Container";

export default function TurnoverEngine() {
  return (
    <section className="py-10" id="engine">
      <Container>
        <div className="mx-auto max-w-4xl rounded-[2rem] bg-brand p-10 shadow-2xl md:p-20">
          <div className="mx-auto flex min-h-[160px] max-w-[280px] flex-col justify-center rounded-2xl bg-white p-8 text-center shadow-lg">
            <h3 className="text-lg font-bold text-slate-950">The Profit Engine</h3>
            <p className="mt-2 text-sm text-slate-500">All consulting – cut costs &amp; waste</p>
          </div>

          <p className="mx-auto mt-10 max-w-xl text-center text-white/90">
            When you want the full transformation, our consulting and
            marketing run together as one flagship engagement
          </p>

          <div className="mt-10 rounded-3xl bg-white/10 p-4 md:p-6">
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <div className="flex w-full max-w-[220px] flex-col justify-center rounded-2xl bg-white p-5 text-center shadow-lg sm:min-h-[150px]">
                <h4 className="whitespace-nowrap font-bold text-slate-950">The Profit Engine</h4>
                <p className="mt-2 text-sm text-slate-500">All consulting – cut costs &amp; waste</p>
              </div>

              <span className="text-3xl font-bold text-white">+</span>

              <div className="flex w-full max-w-[220px] flex-col justify-center rounded-2xl bg-white p-5 text-center shadow-lg sm:min-h-[150px]">
                <h4 className="whitespace-nowrap font-bold text-slate-950">The Growth Engine</h4>
                <p className="mt-2 text-sm text-slate-500">All marketing – drives demand</p>
              </div>

              <span className="text-3xl font-bold text-white">=</span>

              <div className="flex w-full max-w-[220px] flex-col justify-center rounded-2xl bg-slate-950 p-5 text-center shadow-lg sm:min-h-[150px]">
                <h4 className="whitespace-nowrap font-bold text-white">The Turnover Engine</h4>
                <p className="mt-2 text-sm font-semibold uppercase text-brand">Profitable growth</p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
