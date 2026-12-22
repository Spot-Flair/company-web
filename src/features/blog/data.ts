import type { Tone } from "@/data/media";

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  minutes: number;
  categories: string[];
  tags: string[];
  tone: Tone;
  topic: string;
};

export const posts: Post[] = [
  {
    slug: "choosing-a-web-stack",
    title: "Choosing a web stack for a new product",
    excerpt: "Pick proven tools your team can run with confidence, and test them on one real feature before you commit.",
    date: "06 January, 2026",
    author: "SpotFlair team",
    minutes: 2,
    categories: ["Blog", "Tech"],
    tags: ["Next.js", "Architecture"],
    tone: "sunset",
    topic: "Development",
  },
  {
    slug: "frontend-performance-and-user-journeys",
    title: "Frontend performance and user journeys",
    excerpt: "Discover how load time and responsiveness shape the way people move through a product, and where small fixes make the biggest difference.",
    date: "02 February, 2026",
    author: "SpotFlair team",
    minutes: 2,
    categories: ["Blog", "Tech"],
    tags: ["Performance", "UI/UX"],
    tone: "mono",
    topic: "Development",
  },
  {
    slug: "design-systems-for-small-teams",
    title: "Design systems that help small teams move faster",
    excerpt: "Discover how a few shared components and clear rules help a small team ship consistent screens faster, without slowing anyone down.",
    date: "28 January, 2026",
    author: "SpotFlair team",
    minutes: 2,
    categories: ["Blog", "Tech"],
    tags: ["Design systems", "UI/UX"],
    tone: "crimson",
    topic: "Design",
  },
  {
    slug: "shipping-ai-features-responsibly",
    title: "Shipping AI features responsibly",
    excerpt: "How to add AI to a product so that the results are useful, the risks are known and a person stays in control.",
    date: "15 January, 2026",
    author: "SpotFlair team",
    minutes: 2,
    categories: ["Blog", "Tech"],
    tags: ["AI", "Product"],
    tone: "ink",
    topic: "AI",
  },
  {
    slug: "mobile-native-or-cross-platform",
    title: "Mobile: native or cross-platform?",
    excerpt: "What really separates native and cross-platform apps, and how to choose the one that fits your product.",
    date: "21 December, 2025",
    author: "SpotFlair team",
    minutes: 2,
    categories: ["Blog", "Tech"],
    tags: ["Mobile", "Flutter"],
    tone: "steel",
    topic: "Mobile",
  },
  {
    slug: "ci-cd-basics-for-startups",
    title: "CI/CD basics for startups",
    excerpt: "What CI/CD means, and the few automated checks that make every release calmer for a small team.",
    date: "15 January, 2026",
    author: "SpotFlair team",
    minutes: 2,
    categories: ["Blog", "Tech"],
    tags: ["DevOps", "CI/CD"],
    tone: "neon",
    topic: "Cloud & DevOps",
  },
  {
    slug: "accessible-interfaces-from-day-one",
    title: "Accessible interfaces from day one",
    excerpt: "Simple habits that make a product usable by more people, and cheaper to get right early than late.",
    date: "10 January, 2026",
    author: "SpotFlair team",
    minutes: 2,
    categories: ["Blog", "Tech"],
    tags: ["Accessibility", "UI/UX"],
    tone: "rose",
    topic: "Design",
  },
  {
    slug: "cloud-costs-without-surprises",
    title: "Keeping cloud costs free of surprises",
    excerpt: "How clear budgets, alerts and small reviews stop an infrastructure bill from growing unnoticed.",
    date: "19 December, 2025",
    author: "SpotFlair team",
    minutes: 2,
    categories: ["Blog", "Tech"],
    tags: ["Cloud", "Monitoring"],
    tone: "steel",
    topic: "Cloud & DevOps",
  },
  {
    slug: "clean-data-before-dashboards",
    title: "Clean data comes before good dashboards",
    excerpt: "Why a chart is only as useful as the numbers behind it, and where to start tidying them.",
    date: "12 December, 2025",
    author: "SpotFlair team",
    minutes: 2,
    categories: ["Blog", "Tech"],
    tags: ["Data", "Pipelines"],
    tone: "mono",
    topic: "Data",
  },
  {
    slug: "prototypes-that-save-months",
    title: "Prototypes that save months of rework",
    excerpt: "Clicking through a rough version answers questions that a long document never will.",
    date: "03 December, 2025",
    author: "SpotFlair team",
    minutes: 2,
    categories: ["Blog", "Tech"],
    tags: ["Prototyping", "Product"],
    tone: "gold",
    topic: "Design",
  },
];

/** ISO form (YYYY-MM-DD) of a post's date, for search engines. */
export const publishedDate = (post: Post) => new Date(`${post.date.replace(",", "")} UTC`).toISOString().slice(0, 10);

export const readTime = (post: Post) => `${post.minutes} mins`;

/** DEMO DATA — replace with real comments once a comment service is connected. */
export const demoComments = [
  { name: "Reader Name 1", date: "28 January, 2026", reply: false, text: "Demo comment. A reader's thoughts on the article will appear here once real comments are connected." },
  { name: "Reader Name 2", date: "28 January, 2026", reply: true, text: "Demo reply. Answers are shown indented under the comment they belong to." },
  { name: "Reader Name 3", date: "02 February, 2026", reply: false, text: "Demo comment. Replace these three entries with real feedback from your readers." },
];
