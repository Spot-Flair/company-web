export const plans = [
  { name: "Starter", desc: "Launch your brand online with a clean, focused website.", price: "199", per: "/project", time: "Timeline: 2-3 weeks", items: ["Custom design", "Up to 5 pages", "Responsive layout", "Basic SEO setup"] },
  { name: "Brand", desc: "Ongoing creative services to maintain, enhance, and grow your brand's visual identity.", price: "399", per: "/month", time: "Timeline: monthly subscription", items: ["Digital and print identity", "Website updates & management", "Social media branding", "Brand strategy & consulting", "Priority creative support"], featured: true },
  { name: "Studio", desc: "Full-service product design and development for ambitious teams.", price: "999", per: "/project", time: "Timeline: 6-8 weeks", items: ["Discovery workshop", "UI/UX design system", "Custom development", "Launch & support"] },
];

export type Plan = (typeof plans)[number];
