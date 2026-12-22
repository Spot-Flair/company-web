import { site } from "@/data/site";
import { absoluteUrl, siteUrl } from "@/lib/seo";

const organizationId = `${siteUrl}/#organization`;

/** Placeholder contact details are left out, so search engines never learn wrong ones. */
const email = site.email.endsWith(".example") ? undefined : site.email;
const profiles = site.socials.map((s) => s.href).filter((href) => new URL(href).pathname !== "/");

export const publisher = { "@id": organizationId };

export const organization = {
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: site.name,
      url: siteUrl,
      logo: { "@type": "ImageObject", url: absoluteUrl("/brand/logo-mark.png"), width: 512, height: 512 },
      description: site.description,
      areaServed: "Worldwide",
      ...(email && { email }),
      ...(profiles.length > 0 && { sameAs: profiles }),
    },
    { "@type": "WebSite", "@id": `${siteUrl}/#website`, name: site.name, alternateName: new URL(siteUrl).hostname, url: siteUrl, inLanguage: "en", publisher },
  ],
};

export const breadcrumbs = (items: { name: string; path?: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: item.name,
    ...(item.path && { item: absoluteUrl(item.path) }),
  })),
});
