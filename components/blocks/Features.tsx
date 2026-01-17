import * as LucideIcons from "lucide-react";
import { cn } from "@/lib/utils";

interface FeatureItem {
  _key: string;
  title: string;
  description?: string;
  icon?: string;
}

interface FeaturesProps {
  heading?: string;
  subheading?: string;
  items: FeatureItem[];
  columns?: 2 | 3 | 4;
}

function getIcon(iconName: string) {
  const iconKey = iconName
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("") as keyof typeof LucideIcons;

  const Icon = LucideIcons[iconKey];
  if (Icon && typeof Icon === "function") {
    return Icon as React.ComponentType<{ className?: string }>;
  }
  return LucideIcons.Star;
}

export function Features({
  heading,
  subheading,
  items,
  columns = 3,
}: FeaturesProps) {
  const gridCols = {
    2: "md:grid-cols-2",
    3: "md:grid-cols-2 lg:grid-cols-3",
    4: "md:grid-cols-2 lg:grid-cols-4",
  };

  return (
    <section className="w-full py-16 md:py-24">
      <div className="container mx-auto px-4">
        {(heading || subheading) && (
          <div className="mb-12 text-center">
            {heading && (
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
                {heading}
              </h2>
            )}
            {subheading && (
              <p className="mt-4 text-lg text-muted-foreground">{subheading}</p>
            )}
          </div>
        )}
        <div className={cn("grid gap-8", gridCols[columns])}>
          {items?.map((item) => {
            const Icon = item.icon ? getIcon(item.icon) : LucideIcons.Star;
            return (
              <div
                key={item._key}
                className="flex flex-col items-center text-center p-6 rounded-lg border bg-card"
              >
                <div className="mb-4 rounded-full bg-primary/10 p-3">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">{item.title}</h3>
                {item.description && (
                  <p className="text-muted-foreground">{item.description}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
