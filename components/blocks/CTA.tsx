import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface CTAButton {
  _key: string;
  label: string;
  href: string;
  variant?: "default" | "secondary" | "outline" | "ghost";
}

interface CTAProps {
  heading: string;
  text?: string;
  buttons?: CTAButton[];
  backgroundColor?: "default" | "primary" | "secondary" | "accent";
}

export function CTA({
  heading,
  text,
  buttons,
  backgroundColor = "default",
}: CTAProps) {
  const bgClasses = {
    default: "bg-muted",
    primary: "bg-primary text-primary-foreground",
    secondary: "bg-secondary text-secondary-foreground",
    accent: "bg-accent text-accent-foreground",
  };

  const isPrimary = backgroundColor === "primary";

  return (
    <section className={cn("w-full py-16 md:py-24", bgClasses[backgroundColor])}>
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
          {heading}
        </h2>
        {text && (
          <p
            className={cn(
              "mt-4 text-lg max-w-2xl mx-auto",
              isPrimary ? "text-primary-foreground/90" : "text-muted-foreground"
            )}
          >
            {text}
          </p>
        )}
        {buttons && buttons.length > 0 && (
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            {buttons.map((button) => (
              <Button
                key={button._key}
                asChild
                variant={
                  isPrimary && button.variant === "default"
                    ? "secondary"
                    : button.variant || "default"
                }
                size="lg"
              >
                <Link href={button.href}>{button.label}</Link>
              </Button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
