import { TrendingUpIcon } from "./icons";

export default function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div className="grid h-[300px] grid-cols-2 gap-3">
        <div className="relative col-span-1 flex flex-col justify-between overflow-hidden rounded-2xl bg-slate-900 p-5">
          <span className="text-xs font-medium text-slate-400">Team Silhouette</span>

          <div>
            <span className="inline-block rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-slate-900">
              We do both
            </span>
            <p className="mt-3 text-xl font-bold leading-tight text-white">
              Cuts cost and build revenue
            </p>
          </div>
        </div>

        <div className="col-span-1 flex flex-col gap-3">
          <div className="flex flex-1 flex-col justify-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="relative h-2 w-full rounded-full bg-slate-200">
              <div className="absolute left-0 top-0 h-2 w-[85%] rounded-full bg-brand" />
              <div className="absolute -top-[3px] left-[85%] h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 border-brand bg-white" />
            </div>
            <div className="h-2 w-2/5 rounded-full bg-slate-800" />
          </div>

          <div className="flex flex-1 items-center rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-sm text-slate-500">
              No obligation — a straight conversation about your business.
            </p>
          </div>
        </div>
      </div>

      <div className="absolute -top-4 right-2 flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900 text-brand shadow-lg">
        <TrendingUpIcon />
      </div>
    </div>
  );
}
