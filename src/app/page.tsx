import Container from "@/components/Container";
import Button from "@/components/Button";
import HeroVisual from "@/components/HeroVisual";
import WhatBringsYouHere from "@/components/sections/WhatBringsYouHere";
import ServicesCarousel from "@/components/sections/ServicesCarousel";
import StudioReel from "@/components/sections/StudioReel";
import WhyDifferent from "@/components/sections/WhyDifferent";
import TurnoverEngine from "@/components/sections/TurnoverEngine";
import FinalCta from "@/components/sections/FinalCta";
import { ArrowRightIcon, ChevronRightIcon } from "@/components/icons";

const TAGS = [
  "Brand Films",
  "Social media",
  "Search Engine",
  "Content",
  "Google Ads",
  "Email",
  "Performance",
  "Turnarounds",
  "Go-To-Market"
];

export default function HomePage() {
  return (
    <>
      <section className="bg-gradient-to-b from-slate-100 to-white py-10">
        <Container className="grid gap-8 md:grid-cols-[1.15fr_1fr] md:items-start">
          <div>
            <h1 className="text-5xl font-extrabold leading-[1.08] tracking-tight text-slate-950">
              Fix.
              <br />
              Scale.
              <br />
              Launch.
              <br />
              <span className="text-brand">for profitable growth</span>
            </h1>
            <p className="mt-5 max-w-lg text-slate-600">
              Management consulting and marketing execution under one roof.
              Take a single service, or the full engine — either way, we
              don&apos;t just advise. We execute.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/contact">
                Talk to the Studio
                <ArrowRightIcon />
              </Button>
              <Button href="#services" variant="secondary">
                Show me what you do
                <ChevronRightIcon />
              </Button>
            </div>
            <div className="mt-6 flex max-w-lg flex-wrap gap-2">
              {TAGS.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 px-3 py-1 text-sm text-slate-700"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <HeroVisual />
        </Container>
      </section>

      <WhatBringsYouHere />
      <ServicesCarousel />
      <StudioReel />
      <WhyDifferent />
      <TurnoverEngine />
      <FinalCta />
    </>
  );
}
