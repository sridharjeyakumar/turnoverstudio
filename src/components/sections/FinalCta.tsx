import Container from "@/components/Container";
import Button from "@/components/Button";

export default function FinalCta() {
  return (
    <section className="bg-slate-950 py-10 text-white">
      <Container className="text-center">
        <h2 className="text-4xl font-extrabold">
          Not sure where you fit? Let&apos;s talk
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-slate-300">
          Tell us where your business is and we will show you the shortest
          path to profitable growth.
        </p>
        <Button href="/contact" variant="secondary" className="mt-8 !border-white !text-white hover:!bg-white/10">
          Book a consultation
        </Button>
      </Container>
    </section>
  );
}
