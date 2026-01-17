import { groq } from "next-sanity";

// Page queries
export const pageBySlugQuery = groq`
  *[_type == "page" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    seo,
    content
  }
`;

export const allPagesQuery = groq`
  *[_type == "page"] {
    _id,
    title,
    slug
  }
`;

// Settings queries
export const siteSettingsQuery = groq`
  *[_type == "siteSettings"][0] {
    title,
    description,
    logo,
    favicon,
    socialLinks
  }
`;

// Navigation queries
export const navigationQuery = groq`
  *[_type == "navigation"][0] {
    items[] {
      _key,
      label,
      href,
      isExternal
    }
  }
`;
