import Link from "next/link";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { client } from "@/sanity/lib/client";
import { navigationQuery, siteSettingsQuery } from "@/sanity/lib/queries";

interface NavItem {
  _key: string;
  label: string;
  href: string;
  isExternal?: boolean;
}

interface Navigation {
  items: NavItem[];
}

interface SiteSettings {
  title: string;
}

async function getNavigation(): Promise<Navigation | null> {
  return client.fetch(navigationQuery);
}

async function getSiteSettings(): Promise<SiteSettings | null> {
  return client.fetch(siteSettingsQuery);
}

export async function Header() {
  const [navigation, settings] = await Promise.all([
    getNavigation(),
    getSiteSettings(),
  ]);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center space-x-2">
          <span className="text-xl font-bold">{settings?.title || "Site Vitrine"}</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          {navigation?.items?.map((item) => (
            <Link
              key={item._key}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              {...(item.isExternal && {
                target: "_blank",
                rel: "noopener noreferrer",
              })}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="h-5 w-5" />
          <span className="sr-only">Menu</span>
        </Button>
      </div>
    </header>
  );
}
