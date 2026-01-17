/* eslint-disable @typescript-eslint/no-explicit-any */
import { Hero } from "./Hero";
import { Features } from "./Features";
import { CTA } from "./CTA";
import { TextBlock } from "./TextBlock";

interface BlockRendererProps {
  blocks: any[];
}

export function BlockRenderer({ blocks }: BlockRendererProps) {
  if (!blocks || blocks.length === 0) return null;

  return (
    <>
      {blocks.map((block) => {
        switch (block._type) {
          case "hero":
            return <Hero key={block._key} {...block} />;
          case "features":
            return <Features key={block._key} {...block} />;
          case "cta":
            return <CTA key={block._key} {...block} />;
          case "textBlock":
            return <TextBlock key={block._key} {...block} />;
          default:
            console.warn(`Unknown block type: ${block._type}`);
            return null;
        }
      })}
    </>
  );
}
