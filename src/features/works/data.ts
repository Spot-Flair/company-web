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
  /** Lead sentence and the muted text after it. */
  challenge: [lead: string, rest: string];
  solution: [lead: string, rest: string];
};

export const works: Work[] = [
  { slug: "fintech-dashboard", title: "Fintech dashboard concept", tags: ["UI/UX", "Web app", "Fintech"], year: "2026", tone: "sand", photo: photos.charts, gallery: [photos.screens, photos.laptop, photos.planning, photos.designer, photos.webdev, photos.overhead, photos.desk],
    challenge: ["Money data is dense, and people read it under pressure.", "The screens have to show balances, trends and warnings at a glance, without hiding the detail an analyst needs."],
    solution: ["One summary first, with every figure opening into its detail.", "Consistent charts, clear number formats and saved filters let people answer a question without exporting a spreadsheet."] },
  { slug: "ai-assistant", title: "AI assistant concept", tags: ["AI", "Development", "Product"], year: "2026", tone: "fire", photo: photos.shapes, gallery: [photos.code, photos.developer, photos.codeB, photos.review, photos.fluid, photos.maze, photos.officeA],
    challenge: ["People need to know when they can trust an answer.", "An assistant that sounds certain about everything is risky, so the design has to show where each answer comes from."],
    solution: ["Short answers, with the source beside each one.", "People can correct a reply, start again or hand over to a person, and the assistant only acts after they confirm."] },
  { slug: "mobile-store", title: "Mobile store concept", tags: ["iOS", "Android", "E-commerce"], year: "2026", tone: "mono", photo: photos.phone, gallery: [photos.designer, photos.wireframe, photos.laptop, photos.remote, photos.coral, photos.desk, photos.teamTable],
    challenge: ["Shopping on a phone happens in short, interrupted moments.", "People browse with one hand, leave and come back, so nothing they chose should be lost."],
    solution: ["Large pictures, controls within thumb reach and a basket that waits.", "One shared codebase would serve iOS and Android, with checkout kept to as few steps as possible."] },
  { slug: "clinic-booking", title: "Clinic booking platform concept", tags: ["Web app", "Cloud", "Health"], year: "2026", tone: "steel", photo: photos.review, gallery: [photos.teamTable, photos.laptop, photos.whiteboard, photos.planning, photos.screens, photos.overhead, photos.officeA],
    challenge: ["Booking a visit should not need a phone call.", "Patients want a free time quickly, while staff need a calendar they can rely on and private details kept safe."],
    solution: ["A calendar that shows only times that are really free.", "Patients book in a few steps with clear reminders, and staff manage changes in one view with access limited by role."] },
  { slug: "cloud-monitor", title: "Cloud monitoring concept", tags: ["DevOps", "Data", "Dashboard"], year: "2026", tone: "neon", photo: photos.servers, gallery: [photos.datacenter, photos.rack, photos.charts, photos.code, photos.officeA, photos.codeB, photos.developer],
    challenge: ["Too many alerts are as bad as none.", "Teams need to see what is broken, who is affected and what changed, before their users tell them."],
    solution: ["One status view that groups related alerts into a single problem.", "Each problem links to its logs, recent releases and owner, so the first minutes go on fixing rather than searching."] },
  { slug: "game-community", title: "Game community concept", tags: ["Games", "Realtime", "Backend"], year: "2026", tone: "forest", photo: photos.fluid, gallery: [photos.maze, photos.code, photos.shapes, photos.developer, photos.codeB, photos.coral, photos.officeA],
    challenge: ["A community needs to feel alive from the first visit.", "Chat, events and scores change every second, and the service has to stay quick when everyone arrives at once."],
    solution: ["Live updates for what matters, and calm pages for the rest.", "Rooms, events and profiles share one realtime service, with moderation tools designed in from the start."] },
];

/** Details shared by every project page. */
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
