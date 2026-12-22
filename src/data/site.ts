import { photos } from "@/data/media";

export type Link = { label: string; href: string };

export const site = {
  name: "SpotFlair",
  description: "Web, mobile, cloud and AI software services for clients worldwide.",
  tagline: ["A software startup", "serving clients worldwide"],
  summary: "Software services worldwide",
  copyright: "Copyright SpotFlair. All rights reserved",
  year: 2026,
  email: "hello@sortflair.com",
  // TODO: replace with the company's own profile pages.
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com" },
    { label: "Github", href: "https://github.com" },
    { label: "Instagram", href: "https://www.instagram.com" },
    { label: "Behance", href: "https://www.behance.net" },
    { label: "Dribbble", href: "https://dribbble.com" },
  ],
} as const;

/** Main menu. */
export const nav: Link[] = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Works", href: "/works" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const footerDiscover: Link[] = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/about" },
  { label: "Case studies", href: "/works" },
  { label: "Services", href: "/services" },
  { label: "Our team", href: "/team" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const footerInfo: Link[] = [
  { label: "Pricing", href: "/pricing" },
  { label: "FAQ", href: "/faq" },
];

/** Short footer used on article and utility pages. */
export const footerShort: Link[] = [
  { label: "Home", href: "/" },
  { label: "Works", href: "/works" },
  { label: "Studio", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

/** Tags that fall into the "Let's talk" band. */
export const disciplines = [
  "UI/UX", "Web design", "Development", "Applications", "Packaging", "3D models",
  "Logo design", "App design", "Branding", "Print design", "Visual identity", "Guidelines",
  "Brand strategy", "Interactions",
];

export const ctaMarquee = [
  { label: "Web apps", tone: "ink", src: photos.webdev },
  { label: "Mobile apps", tone: "crimson", src: photos.phone },
  { label: "Cloud", tone: "neon", src: photos.servers },
  { label: "Development", tone: "sand", src: photos.laptop },
  { label: "UI/UX design", tone: "mono", src: photos.wireframe },
  { label: "Data", tone: "steel", src: photos.datacenter },
  { label: "AI", tone: "fire", src: photos.shapes },
] as const;
