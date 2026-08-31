import Link from "next/link";
import type { Metadata } from "next";
import Container from "@/components/Container";
import Card from "@/components/Card";
import { getAllPostsMeta } from "@/lib/posts";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Blog — TurnoverStudio",
  description: "Insights on marketing, consulting and profitable growth.",
  path: "/blog"
});

export default function BlogIndexPage() {
  const posts = getAllPostsMeta();

  return (
    <Container className="py-16">
      <h1 className="text-4xl font-bold">Blog</h1>
      <p className="mt-3 text-slate-600">
        Insights on marketing, consulting and profitable growth.
      </p>

      {posts.length === 0 ? (
        <p className="mt-10 text-slate-500">
          No posts yet — add one from the CMS at{" "}
          <Link href="/admin" className="text-brand underline">
            /admin
          </Link>
          .
        </p>
      ) : (
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`}>
              <Card className="h-full transition-shadow hover:shadow-md">
                <p className="text-xs font-semibold uppercase text-brand">
                  {post.date}
                </p>
                <h2 className="mt-2 text-xl font-bold">{post.title}</h2>
                <p className="mt-2 text-sm text-slate-600">{post.description}</p>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </Container>
  );
}
