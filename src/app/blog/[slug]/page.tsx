import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Container from "@/components/Container";
import JsonLd from "@/components/JsonLd";
import { getAllPostSlugs, getPostBySlug } from "@/lib/posts";
import { articleJsonLd, buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const post = await getPostBySlug(params.slug);
  if (!post) return {};

  return buildMetadata({
    title: `${post.title} — TurnoverStudio`,
    description: post.description,
    path: `/blog/${post.slug}`,
    image: post.image
  });
}

export default async function BlogPostPage({
  params
}: {
  params: { slug: string };
}) {
  const post = await getPostBySlug(params.slug);
  if (!post) notFound();

  return (
    <Container className="py-16">
      <JsonLd
        data={articleJsonLd({
          title: post.title,
          description: post.description,
          date: post.date,
          path: `/blog/${post.slug}`,
          image: post.image
        })}
      />
      <article className="mx-auto max-w-3xl">
        <p className="text-xs font-semibold uppercase text-brand">{post.date}</p>
        <h1 className="mt-2 text-4xl font-bold">{post.title}</h1>
        <div
          className="prose prose-slate mt-8 max-w-none"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: post.contentHtml }}
        />
      </article>
    </Container>
  );
}
