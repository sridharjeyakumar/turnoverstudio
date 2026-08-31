import type { Metadata } from "next";

export const siteConfig = {
  name: "TurnoverStudio",
  description:
    "Management consulting and marketing execution under one roof. Take a single service, or the full engine.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://example.com"
};

export function buildMetadata(opts: {
  title: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  const url = `${siteConfig.url}${opts.path}`;
  const image = opts.image || `${siteConfig.url}/og-default.png`;

  return {
    title: opts.title,
    description: opts.description,
    alternates: { canonical: url },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url,
      siteName: siteConfig.name,
      images: [{ url: image }],
      type: "website"
    },
    twitter: {
      card: "summary_large_image",
      title: opts.title,
      description: opts.description,
      images: [image]
    }
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description
  };
}

export function articleJsonLd(opts: {
  title: string;
  description: string;
  date: string;
  path: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: opts.title,
    description: opts.description,
    datePublished: opts.date,
    url: `${siteConfig.url}${opts.path}`,
    image: opts.image ? [opts.image] : undefined
  };
}
