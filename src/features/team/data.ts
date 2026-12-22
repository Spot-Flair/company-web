import type { Tone } from "@/data/media";

export type Member = { name: string; role: string; tone: Tone };

export const team: Member[] = [
  { name: "Engineering", role: "Web, mobile & backend development", tone: "sand" },
  { name: "Product design", role: "Research, UI/UX & brand", tone: "gold" },
  { name: "Cloud & DevOps", role: "Infrastructure, delivery & monitoring", tone: "neon" },
  { name: "AI & data", role: "Generative AI, pipelines & analytics", tone: "aurora" },
];

export const expectations = [
  { quote: "Clear communication from the first call.", rest: " You see progress at every milestone and always know what happens next.", title: "How we talk", note: "Regular demos and written updates", tone: "forest" as Tone },
  { quote: "Software built to last.", rest: " Readable code, tested releases and documentation your team can pick up.", title: "How we build", note: "Performance and accessibility included", tone: "rose" as Tone },
];
