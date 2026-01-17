import { notFound } from "next/navigation";
import { Metadata } from "next";
import { client } from "@/sanity/lib/client";
import { BlockRenderer } from "@/components/blocks/BlockRenderer";
import { groq } from "next-sanity";

const pageBySlugQuery = groq`
  *[_type == "page" && slug.current == $slug][0] {
    _id,
    title,
    seo,
    content
  }
`;

const allPagesQuery = groq`
  *[_type == "page" && slug.current != "/"] {
    "slug": slug.current
  }
`;

interface PageProps {
  params: Promise<{ slug: string }>;
}

async function getPage(slug: string) {
  return client.fetch(pageBySlugQuery, { slug });
}

export async function generateStaticParams() {
  const pages = await client.fetch(allPagesQuery);
  return pages.map((page: { slug: string }) => ({
    slug: page.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = await getPage(slug);

  if (!page) {
    return {};
  }

  return {
    title: page.seo?.metaTitle || page.title,
    description: page.seo?.metaDescription || "",
  };
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const page = await getPage(slug);

  if (!page) {
    notFound();
  }

  return <BlockRenderer blocks={page.content} />;
}
