import { photos, videos, type Tone, type Video } from "@/data/media";

export const heroSlides: { tone: Tone; src?: string; video?: Video }[] = [
  { tone: "bonsai", video: videos.typing },
  { tone: "sand", src: photos.teamTable },
  { tone: "neon", video: videos.office },
  { tone: "ink", src: photos.designer },
  { tone: "rose", src: photos.code },
];

export const stats = [
  { value: 7, suffix: "", label: "Core software services under one roof" },
  { value: 3, suffix: "", label: "Clear steps from strategy to launch" },
  { value: 4, suffix: "", label: "Industries we design and build for" },
  { value: 2, suffix: "", label: "Platforms we build for: web and mobile" },
];

export const industries = [
  { id: "fintech", title: "Fintech", tags: ["Frontend", "Integrations", "Backend"], text: "Innovative financial solutions, from digital banking to", rest: "payment processing and investment platforms.", tone: "gold" as Tone, src: photos.charts },
  { id: "ai", title: "AI-powered solutions", tags: ["UI/UX", "Web design", "Packaging", "Motion", "3D models"], text: "Intelligent automation, predictive analytics,", rest: "and machine learning-driven applications.", tone: "forest" as Tone, src: photos.maze },
  { id: "cyber", title: "Cybersecurity", tags: ["Brand strategy", "Logo design", "Guidelines"], text: "Advanced threat detection, encryption solutions,", rest: "and secure data protection.", tone: "ink" as Tone, src: photos.rack },
  { id: "games", title: "Game Industry", tags: ["E-commerce", "Maintenance", "Support"], text: "Immersive experiences, multiplayer platforms,", rest: "and game engine development.", tone: "rose" as Tone, src: photos.fluid },
];

export const solutions = {
  statement: {
    lead: "We are a software development startup building web, mobile and cloud products for businesses worldwide.",
    rest: "We help you turn ideas into software people enjoy using.",
  },
  steps: [
    { icon: "strategy", title: "Strategy", text: "We learn your goals and users, then agree what to build first and how we will know it works.", phase: "Phase 01" },
    { icon: "design", title: "Design", text: "We sketch and prototype the screens so you can try the product before any of it is built.", phase: "Phase 02" },
    { icon: "development", title: "Development", text: "We build in small steps, test as we go and release so that changes are easy to make later.", phase: "Phase 03" },
  ],
} as const;
