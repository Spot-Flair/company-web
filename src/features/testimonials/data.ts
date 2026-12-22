import { people } from "@/data/media";

/**
 * DEMO DATA — replace with real client feedback (used with their permission),
 * then set `isDemo` to false to remove the "Demo" label.
 * The layout is designed for five reviews and four gallery pictures.
 * An empty `testimonials` array hides the whole section.
 */
export const isDemo = true;

export const rating = { platform: "Clutch", score: "5.0" };

export type Testimonial = {
  /** Highlighted first part of the quote. */
  quote: string;
  /** Muted remainder. */
  rest: string;
  name: string;
  role: string;
  company: string;
  href: string;
  /** Client photo, e.g. "/clients/jane.jpg" placed in public/. Initials are shown without it. */
  photo?: string;
};

export const testimonials: Testimonial[] = [
  { quote: "Working with the SpotFlair team was", rest: "an absolute pleasure!", name: "Client Name 1", photo: people.headphones, role: "Brand manager", company: "Company A", href: "/works" },
  { quote: "SpotFlair took the time to understand our business needs", rest: "and translated them into a beautifully designed, user-friendly product.", name: "Client Name 2", photo: people.redRoom, role: "CEO", company: "Company B", href: "/works" },
  { quote: "The team nailed it! They understood our vision", rest: "and delivered a sleek, intuitive app that our users love.", name: "Client Name 3", photo: people.coder, role: "Senior designer", company: "Company C", href: "/works" },
  { quote: "The team's attention to detail, creativity, and technical expertise exceeded our expectations.", rest: "We've received very positive feedback from our customers.", name: "Client Name 4", photo: people.silhouette, role: "CTO", company: "Company D", href: "/works" },
  { quote: "Amazing experience!", rest: "Our new website truly reflects our brand.", name: "Client Name 5", photo: people.profile, role: "Brand manager", company: "Company E", href: "/works" },
];

/** Square pictures scattered between the cards. */
export const galleryPhotos = [people.headphones, people.redRoom, people.coder, people.silhouette];
