import Link from "next/link";
import { Facebook, Instagram, Linkedin, Twitter, Youtube } from "lucide-react";
import { client } from "@/sanity/lib/client";
import { siteSettingsQuery, navigationQuery } from "@/sanity/lib/queries";

interface SocialLink {
  _key: string;
  platform: string;
  url: string;
}

interface SiteSettings {
  title: string;
  socialLinks?: SocialLink[];
  footer?: {
    copyright?: string;
    showSocialLinks?: boolean;
  };
}

interface NavItem {
  _key: string;
  label: string;
  href: string;
}

interface Navigation {
  items: NavItem[];
}

const socialIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  facebook: Facebook,
  instagram: Instagram,
  linkedin: Linkedin,
  twitter: Twitter,
  youtube: Youtube,
};

async function getSiteSettings(): Promise<SiteSettings | null> {
  return client.fetch(siteSettingsQuery);
}

async function getNavigation(): Promise<Navigation | null> {
  return client.fetch(navigationQuery);
}

export async function Footer() {
  const [settings, navigation] = await Promise.all([
    getSiteSettings(),
    getNavigation(),
  ]);

  const currentYear = new Date().getFullYear();
  const copyright =
    settings?.footer?.copyright ||
    `© ${currentYear} ${settings?.title || "Site Vitrine"}. Tous droits réservés.`;

  return (
    <footer className="w-full border-t bg-muted/50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Brand */}
          <div>
            <Link href="/" className="text-xl font-bold">
              {settings?.title || "Site Vitrine"}
            </Link>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider">
              Navigation
            </h3>
            <nav className="flex flex-col space-y-2">
              {navigation?.items?.map((item) => (
                <Link
                  key={item._key}
                  href={item.href}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Social Links */}
          {settings?.footer?.showSocialLinks && settings?.socialLinks && (
            <div>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider">
                Suivez-nous
              </h3>
              <div className="flex space-x-4">
                {settings.socialLinks.map((social) => {
                  const Icon = socialIcons[social.platform];
                  if (!Icon) return null;
                  return (
                    <a
                      key={social._key}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <Icon className="h-5 w-5" />
                      <span className="sr-only">{social.platform}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Copyright */}
        <div className="mt-12 border-t pt-8 text-center text-sm text-muted-foreground">
          {copyright}
        </div>
      </div>
    </footer>
  );
}
