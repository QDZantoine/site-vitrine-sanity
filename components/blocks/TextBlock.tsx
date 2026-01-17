import { PortableText, PortableTextComponents, PortableTextBlock } from "next-sanity";
import { cn } from "@/lib/utils";

interface TextBlockProps {
  heading?: string;
  content?: PortableTextBlock[];
  alignment?: "left" | "center" | "right";
}

const portableTextComponents: PortableTextComponents = {
  block: {
    h2: ({ children }) => (
      <h2 className="text-2xl font-bold mt-8 mb-4">{children}</h2>
    ),
    h3: ({ children }) => (
      <h3 className="text-xl font-semibold mt-6 mb-3">{children}</h3>
    ),
    h4: ({ children }) => (
      <h4 className="text-lg font-semibold mt-4 mb-2">{children}</h4>
    ),
    normal: ({ children }) => (
      <p className="mb-4 leading-relaxed">{children}</p>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-primary pl-4 italic my-4">
        {children}
      </blockquote>
    ),
  },
  marks: {
    strong: ({ children }) => <strong className="font-bold">{children}</strong>,
    em: ({ children }) => <em className="italic">{children}</em>,
    underline: ({ children }) => <span className="underline">{children}</span>,
    link: ({ children, value }) => (
      <a
        href={value?.href}
        target={value?.blank ? "_blank" : undefined}
        rel={value?.blank ? "noopener noreferrer" : undefined}
        className="text-primary underline hover:no-underline"
      >
        {children}
      </a>
    ),
  },
};

export function TextBlock({ heading, content, alignment = "left" }: TextBlockProps) {
  const alignmentClasses = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  };

  return (
    <section className="w-full py-16 md:py-24">
      <div className={cn("container mx-auto px-4 max-w-3xl", alignmentClasses[alignment])}>
        {heading && (
          <h2 className="text-3xl font-bold tracking-tight mb-8">{heading}</h2>
        )}
        {content && (
          <div className="prose prose-lg dark:prose-invert max-w-none">
            <PortableText value={content} components={portableTextComponents} />
          </div>
        )}
      </div>
    </section>
  );
}
