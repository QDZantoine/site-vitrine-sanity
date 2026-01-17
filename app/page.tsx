import { client } from "@/sanity/lib/client";
import { BlockRenderer } from "@/components/blocks/BlockRenderer";
import { groq } from "next-sanity";

const homePageQuery = groq`
  *[_type == "page" && slug.current == "/"][0] {
    _id,
    title,
    seo,
    content
  }
`;

async function getHomePage() {
  return client.fetch(homePageQuery);
}

export default async function Home() {
  const page = await getHomePage();

  if (!page) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold">Page d&apos;accueil non trouvée</h1>
          <p className="mt-2 text-muted-foreground">
            Créez une page avec le slug &quot;/&quot; dans Sanity Studio.
          </p>
        </div>
      </div>
    );
  }

  return <BlockRenderer blocks={page.content} />;
}
