import Container from "@/components/Container";
import { PlayIcon } from "@/components/icons";

export default function StudioReel() {
  return (
    <section className="py-10">
      <Container className="text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand">
          See us in action
        </p>
        <h2 className="mt-2 text-4xl font-extrabold text-slate-950">
          The studio reel
        </h2>

        <button
          type="button"
          aria-label="Play studio reel"
          className="group relative mx-auto mt-10 flex aspect-video w-full max-w-3xl items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-slate-800 to-slate-950"
        >
          <div className="absolute left-6 top-6 text-left text-white">
            <p className="text-2xl font-extrabold">Studio Reel</p>
            <p className="text-sm text-slate-300">Creative video production — film &amp; motion design</p>
          </div>
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand text-white shadow-lg transition-transform group-hover:scale-105">
            <PlayIcon />
          </span>
        </button>
      </Container>
    </section>
  );
}
