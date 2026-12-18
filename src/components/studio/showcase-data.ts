export interface ShowcaseSlide {
  id: string;
  tag: string;
  /** Background colour of the tag pill. */
  color: string;
  title: string;
  cta: string;
  href: string;
  /** Replace with real project photography (WebP/JPG, 2400x1500, subject right of centre). */
  image: string;
  /** Optional bottom-right card. */
  card?: { title: string; href: string };
}

export const SHOWCASE_SLIDES: readonly ShowcaseSlide[] = [
  {
    id: "fintech",
    tag: "Fintech",
    color: "#F0774A",
    title: "Banking apps, dashboards, and systems for confident money decisions",
    cta: "See fintech work",
    href: "#contact",
    image: "/showcase/fintech.webp",
    card: { title: "Fintech Case Book", href: "#contact" },
  },
  {
    id: "commerce",
    tag: "Commerce",
    color: "#D9BC8C",
    title: "Storefronts and checkout flows for brands that sell everywhere",
    cta: "See commerce work",
    href: "#contact",
    image: "/showcase/commerce.webp",
  },
  {
    id: "health",
    tag: "Health",
    color: "#9DB7E0",
    title: "Calm, accessible platforms shaped around the people who use them",
    cta: "See health work",
    href: "#contact",
    image: "/showcase/health.webp",
  },
  {
    id: "saas",
    tag: "SaaS",
    color: "#D5E5A3",
    title: "Workspace products that make complex operations feel simple",
    cta: "See SaaS work",
    href: "#contact",
    image: "/showcase/saas.webp",
    card: { title: "SaaS Case Book", href: "#contact" },
  },
  {
    id: "identity",
    tag: "Identity",
    color: "#E4E0D5",
    title: "Brand and motion systems that stay consistent at every size",
    cta: "See identity work",
    href: "#contact",
    image: "/showcase/identity.webp",
    card: { title: "Identity Case Book", href: "#contact" },
  },
];
