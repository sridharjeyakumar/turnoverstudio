import type { Metadata } from "next";
import Container from "@/components/Container";
import ContactForm from "@/components/ContactForm";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contact — TurnoverStudio",
  description: "Tell us where your business is and we'll show you the shortest path to profitable growth.",
  path: "/contact"
});

export default function ContactPage() {
  return (
    <Container className="py-16">
      <div className="mx-auto max-w-xl text-center">
        <h1 className="text-4xl font-bold">Let&apos;s talk</h1>
        <p className="mt-3 text-slate-600">
          Tell us where your business is and we will show you the shortest
          path to profitable growth.
        </p>
      </div>

      <div className="mx-auto mt-10 max-w-xl">
        <ContactForm />
      </div>
    </Container>
  );
}
