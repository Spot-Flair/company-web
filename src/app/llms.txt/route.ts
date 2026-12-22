import { getPosts } from "@/features/blog/posts";
import { faqs } from "@/features/faq/data";
import { capabilities } from "@/features/services/data";
import { nav, site } from "@/data/site";
import { absoluteUrl } from "@/lib/seo";

/** Plain-text summary of the site for AI assistants (https://llmstxt.org), built from the same data as the pages. */
export async function GET() {
  const posts = await getPosts();

  const text = [
    `# ${site.name}`,
    `> ${site.description}`,
    "## Pages",
    [...nav, { label: "FAQ", href: "/faq" }, { label: "Pricing", href: "/pricing" }].map((l) => `- [${l.label}](${absoluteUrl(l.href)})`).join("\n"),
    "## Services",
    capabilities.map((c) => `- ${c.title}: ${c.detail}`).join("\n"),
    "## Frequently asked questions",
    faqs.map((f) => `### ${f.question}\n${f.answer}`).join("\n\n"),
    "## Articles",
    posts.map((p) => `- [${p.title}](${absoluteUrl(`/blog/${p.slug}`)}): ${p.excerpt}`).join("\n"),
  ].join("\n\n");

  return new Response(`${text}\n`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
