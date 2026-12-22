import { photos, type Tone } from "@/data/media";

export type Work = {
  slug: string;
  title: string;
  tags: string[];
  year: string;
  tone: Tone;
  /** Cover picture (stock photo until you add real screenshots). */
  photo: string;
  /** Extra pictures used down the project page, in order. */
  gallery: string[];
};

export const works: Work[] = [
  { slug: "fintech-dashboard", title: "Fintech dashboard concept", tags: ["UI/UX", "Web app", "Fintech"], year: "2026", tone: "sand", photo: photos.charts, gallery: [photos.screens, photos.laptop, photos.planning, photos.designer, photos.webdev, photos.overhead, photos.desk] },
  { slug: "ai-assistant", title: "AI assistant concept", tags: ["AI", "Development", "Product"], year: "2026", tone: "fire", photo: photos.shapes, gallery: [photos.code, photos.developer, photos.codeB, photos.review, photos.fluid, photos.maze, photos.officeA] },
  { slug: "mobile-store", title: "Mobile store concept", tags: ["iOS", "Android", "E-commerce"], year: "2026", tone: "mono", photo: photos.phone, gallery: [photos.designer, photos.wireframe, photos.laptop, photos.remote, photos.coral, photos.desk, photos.teamTable] },
  { slug: "clinic-booking", title: "Clinic booking platform concept", tags: ["Web app", "Cloud", "Health"], year: "2026", tone: "steel", photo: photos.review, gallery: [photos.teamTable, photos.laptop, photos.whiteboard, photos.planning, photos.screens, photos.overhead, photos.officeA] },
  { slug: "cloud-monitor", title: "Cloud monitoring concept", tags: ["DevOps", "Data", "Dashboard"], year: "2026", tone: "neon", photo: photos.servers, gallery: [photos.datacenter, photos.rack, photos.charts, photos.code, photos.officeA, photos.codeB, photos.developer] },
  { slug: "game-community", title: "Game community concept", tags: ["Games", "Realtime", "Backend"], year: "2026", tone: "forest", photo: photos.fluid, gallery: [photos.maze, photos.code, photos.shapes, photos.developer, photos.codeB, photos.coral, photos.officeA] },
];

/** Text shared by every project page until each has its own write-up. */
export const projectDetails = {
  client: "Internal concept (not client work)",
  industries: "Software",
  services: [
    { title: "Product strategy", text: "We agree who the product is for, what to build first and how to tell whether it works." },
    { title: "UI/UX design", text: "Flows and prototypes come first, so the screens can be tried before anything is built." },
    { title: "Development", text: "Built in small steps and tested as we go, so changes stay easy to make." },
    { title: "Cloud & DevOps", text: "Automated releases and monitoring keep the product reliable after launch." },
  ],
  tech: [
    { title: "Next.js & React", text: "A modern frontend stack for fast, composable pages and smooth navigation." },
    { title: "Node.js", text: "APIs and tooling that keep the frontend and backend in one language and easy to maintain." },
    { title: "Cloud & CI/CD", text: "Automated builds, tests and deployments so releases are small, frequent and safe." },
  ],
};
