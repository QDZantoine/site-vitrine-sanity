import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { urlFor } from "@/sanity/lib/image";
import { cn } from "@/lib/utils";

interface HeroProps {
  heading: string;
  subheading?: string;
  image?: {
    asset: {
      _ref: string;
    };
  };
  cta?: {
    label: string;
    href: string;
    variant?: "default" | "secondary" | "outline";
  };
  alignment?: "left" | "center" | "right";
}

export function Hero({
  heading,
  subheading,
  image,
  cta,
  alignment = "center",
}: HeroProps) {
  const alignmentClasses = {
    left: "text-left items-start",
    center: "text-center items-center",
    right: "text-right items-end",
  };

  return (
    <section className="relative w-full py-24 md:py-32 lg:py-40">
      {image && (
        <div className="absolute inset-0 -z-10">
          <Image
            src={urlFor(image).width(1920).height(1080).url()}
            alt=""
            fill
            className="object-cover brightness-50"
            priority
          />
        </div>
      )}
      <div
        className={cn(
          "container mx-auto flex flex-col gap-6 px-4",
          alignmentClasses[alignment],
          image ? "text-white" : "text-foreground"
        )}
      >
        <h1 className="max-w-4xl text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
          {heading}
        </h1>
        {subheading && (
          <p
            className={cn(
              "max-w-2xl text-lg md:text-xl",
              image ? "text-white/90" : "text-muted-foreground"
            )}
          >
            {subheading}
          </p>
        )}
        {cta && (
          <Button
            asChild
            size="lg"
            variant={cta.variant || "default"}
            className="mt-4"
          >
            <Link href={cta.href}>{cta.label}</Link>
          </Button>
        )}
      </div>
    </section>
  );
}
