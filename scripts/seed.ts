import "dotenv/config";
import { createClient } from "@sanity/client";

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  token: process.env.SANITY_API_WRITE_TOKEN,
  apiVersion: "2024-01-01",
  useCdn: false,
});

async function seed() {
  console.log("🌱 Seeding Sanity content...\n");

  // 1. Site Settings
  console.log("📝 Creating site settings...");
  await client.createOrReplace({
    _id: "siteSettings",
    _type: "siteSettings",
    title: "Mon Site Vitrine",
    description:
      "Template de site vitrine moderne créé avec Next.js et Sanity. Personnalisez facilement le contenu via le studio.",
    socialLinks: [
      { _key: "facebook", platform: "facebook", url: "https://facebook.com" },
      { _key: "instagram", platform: "instagram", url: "https://instagram.com" },
      { _key: "linkedin", platform: "linkedin", url: "https://linkedin.com" },
    ],
    footer: {
      copyright: "© 2024 Mon Site Vitrine. Tous droits réservés.",
      showSocialLinks: true,
    },
  });

  // 2. Navigation
  console.log("🧭 Creating navigation...");
  await client.createOrReplace({
    _id: "mainNavigation",
    _type: "navigation",
    title: "Navigation principale",
    items: [
      { _key: "home", label: "Accueil", href: "/", isExternal: false },
      { _key: "about", label: "À propos", href: "/a-propos", isExternal: false },
      {
        _key: "services",
        label: "Services",
        href: "/services",
        isExternal: false,
      },
      { _key: "contact", label: "Contact", href: "/contact", isExternal: false },
    ],
  });

  // 3. Page d'accueil
  console.log("🏠 Creating home page...");
  await client.createOrReplace({
    _id: "page-home",
    _type: "page",
    title: "Accueil",
    slug: { _type: "slug", current: "home" },
    seo: {
      metaTitle: "Accueil | Mon Site Vitrine",
      metaDescription:
        "Bienvenue sur notre site vitrine. Découvrez nos services et notre expertise.",
    },
    content: [
      {
        _key: "hero-1",
        _type: "hero",
        heading: "Bienvenue sur votre nouveau site",
        subheading:
          "Un template moderne et personnalisable pour créer votre présence en ligne. Gérez facilement votre contenu avec Sanity.",
        alignment: "center",
        cta: {
          label: "Découvrir nos services",
          href: "/services",
          variant: "default",
        },
      },
      {
        _key: "features-1",
        _type: "features",
        heading: "Pourquoi nous choisir ?",
        subheading:
          "Découvrez les avantages qui font la différence pour votre projet.",
        columns: 3,
        items: [
          {
            _key: "feature-1",
            title: "Design Moderne",
            description:
              "Une interface élégante et responsive qui s'adapte à tous les écrans pour une expérience utilisateur optimale.",
            icon: "palette",
          },
          {
            _key: "feature-2",
            title: "Facile à gérer",
            description:
              "Modifiez votre contenu en quelques clics grâce à l'interface intuitive de Sanity Studio.",
            icon: "settings",
          },
          {
            _key: "feature-3",
            title: "Performance",
            description:
              "Construit avec Next.js pour des performances optimales et un excellent référencement SEO.",
            icon: "zap",
          },
        ],
      },
      {
        _key: "cta-1",
        _type: "cta",
        heading: "Prêt à démarrer votre projet ?",
        text: "Contactez-nous dès maintenant pour discuter de vos besoins et obtenir un devis personnalisé.",
        backgroundColor: "primary",
        buttons: [
          {
            _key: "btn-1",
            label: "Nous contacter",
            href: "/contact",
            variant: "default",
          },
          {
            _key: "btn-2",
            label: "En savoir plus",
            href: "/a-propos",
            variant: "outline",
          },
        ],
      },
    ],
  });

  // 4. Page À propos
  console.log("ℹ️ Creating about page...");
  await client.createOrReplace({
    _id: "page-about",
    _type: "page",
    title: "À propos",
    slug: { _type: "slug", current: "a-propos" },
    seo: {
      metaTitle: "À propos | Mon Site Vitrine",
      metaDescription:
        "Découvrez notre histoire, notre équipe et nos valeurs.",
    },
    content: [
      {
        _key: "hero-about",
        _type: "hero",
        heading: "Notre histoire",
        subheading:
          "Depuis notre création, nous accompagnons nos clients dans leur transformation digitale avec passion et expertise.",
        alignment: "center",
      },
      {
        _key: "text-about",
        _type: "textBlock",
        heading: "Qui sommes-nous ?",
        alignment: "left",
        content: [
          {
            _key: "block-1",
            _type: "block",
            style: "normal",
            children: [
              {
                _key: "span-1",
                _type: "span",
                text: "Nous sommes une équipe passionnée par le web et les nouvelles technologies. Notre mission est de créer des sites web modernes, performants et faciles à gérer pour nos clients.",
                marks: [],
              },
            ],
            markDefs: [],
          },
          {
            _key: "block-2",
            _type: "block",
            style: "normal",
            children: [
              {
                _key: "span-2",
                _type: "span",
                text: "Avec ce template, vous bénéficiez de notre expertise en développement web et d'une solution clé en main pour votre présence en ligne.",
                marks: [],
              },
            ],
            markDefs: [],
          },
        ],
      },
      {
        _key: "features-values",
        _type: "features",
        heading: "Nos valeurs",
        columns: 3,
        items: [
          {
            _key: "value-1",
            title: "Innovation",
            description:
              "Nous utilisons les dernières technologies pour créer des solutions modernes.",
            icon: "lightbulb",
          },
          {
            _key: "value-2",
            title: "Qualité",
            description:
              "Chaque projet est réalisé avec le plus grand soin et attention aux détails.",
            icon: "award",
          },
          {
            _key: "value-3",
            title: "Accompagnement",
            description:
              "Nous vous accompagnons à chaque étape de votre projet digital.",
            icon: "users",
          },
        ],
      },
    ],
  });

  // 5. Page Services
  console.log("💼 Creating services page...");
  await client.createOrReplace({
    _id: "page-services",
    _type: "page",
    title: "Services",
    slug: { _type: "slug", current: "services" },
    seo: {
      metaTitle: "Nos Services | Mon Site Vitrine",
      metaDescription:
        "Découvrez notre gamme complète de services web et digitaux.",
    },
    content: [
      {
        _key: "hero-services",
        _type: "hero",
        heading: "Nos services",
        subheading:
          "Une gamme complète de solutions pour répondre à tous vos besoins digitaux.",
        alignment: "center",
      },
      {
        _key: "features-services",
        _type: "features",
        heading: "Ce que nous proposons",
        columns: 3,
        items: [
          {
            _key: "service-1",
            title: "Création de sites web",
            description:
              "Sites vitrines, e-commerce, applications web sur mesure adaptés à vos besoins.",
            icon: "globe",
          },
          {
            _key: "service-2",
            title: "Design UI/UX",
            description:
              "Conception d'interfaces utilisateur modernes et expériences utilisateur optimisées.",
            icon: "layout",
          },
          {
            _key: "service-3",
            title: "Référencement SEO",
            description:
              "Optimisation pour les moteurs de recherche et stratégie de visibilité en ligne.",
            icon: "search",
          },
          {
            _key: "service-4",
            title: "Maintenance",
            description:
              "Support technique, mises à jour et évolutions de votre site web.",
            icon: "wrench",
          },
          {
            _key: "service-5",
            title: "Hébergement",
            description:
              "Solutions d'hébergement performantes et sécurisées pour votre site.",
            icon: "server",
          },
          {
            _key: "service-6",
            title: "Formation",
            description:
              "Formation à l'utilisation de votre site et de l'interface d'administration.",
            icon: "book-open",
          },
        ],
      },
      {
        _key: "cta-services",
        _type: "cta",
        heading: "Un projet en tête ?",
        text: "Parlons-en ensemble et trouvons la solution adaptée à vos besoins.",
        backgroundColor: "secondary",
        buttons: [
          {
            _key: "btn-contact",
            label: "Demander un devis",
            href: "/contact",
            variant: "default",
          },
        ],
      },
    ],
  });

  // 6. Page Contact
  console.log("📧 Creating contact page...");
  await client.createOrReplace({
    _id: "page-contact",
    _type: "page",
    title: "Contact",
    slug: { _type: "slug", current: "contact" },
    seo: {
      metaTitle: "Contact | Mon Site Vitrine",
      metaDescription:
        "Contactez-nous pour discuter de votre projet ou obtenir plus d'informations.",
    },
    content: [
      {
        _key: "hero-contact",
        _type: "hero",
        heading: "Contactez-nous",
        subheading:
          "Une question, un projet ? N'hésitez pas à nous écrire, nous vous répondrons dans les plus brefs délais.",
        alignment: "center",
      },
      {
        _key: "text-contact",
        _type: "textBlock",
        heading: "Nos coordonnées",
        alignment: "center",
        content: [
          {
            _key: "block-email",
            _type: "block",
            style: "normal",
            children: [
              {
                _key: "span-email",
                _type: "span",
                text: "Email : contact@monsite.fr",
                marks: [],
              },
            ],
            markDefs: [],
          },
          {
            _key: "block-phone",
            _type: "block",
            style: "normal",
            children: [
              {
                _key: "span-phone",
                _type: "span",
                text: "Téléphone : 01 23 45 67 89",
                marks: [],
              },
            ],
            markDefs: [],
          },
          {
            _key: "block-address",
            _type: "block",
            style: "normal",
            children: [
              {
                _key: "span-address",
                _type: "span",
                text: "Adresse : 123 Rue de l'Exemple, 75000 Paris",
                marks: [],
              },
            ],
            markDefs: [],
          },
        ],
      },
    ],
  });

  console.log("\n✅ Seeding complete!");
  console.log("📄 Created: siteSettings, navigation, 4 pages (home, about, services, contact)");
}

seed().catch(console.error);
