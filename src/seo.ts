import { articles } from "./data/articles";
import { faqs } from "./data/faqs";

export const SITE_URL = "https://www.siriusnaturals.com";
const SITE_NAME = "Sirius Shea Butter";
const ORG_ID = `${SITE_URL}/#organization`;

type JsonLd = Record<string, unknown>;

export type Seo = {
  title: string;
  description: string;
  image: string;
  type: "website" | "article";
  /** Absolute page address. Missing for pages that should not be indexed. */
  canonical?: string;
  jsonLd: JsonLd[];
};

export type HeadTag = {
  tag: "title" | "meta" | "link" | "script";
  attrs: Record<string, string>;
  text?: string;
};

const photo = (id: string) => `https://images.unsplash.com/${id}?w=1200&h=630&fit=crop&fm=jpg&q=80`;
const DEFAULT_IMAGE = photo("photo-1535940360221-641a69c43bac");

type Page = { title: string; description: string; name: string; image?: string };

const pages: Record<string, Page | undefined> = {
  "/": {
    name: "Home",
    title: "Bulk Shea Butter & Shea Nuts from Ghana | Sirius Shea Butter",
    description: "Ghanaian supplier selling unrefined shea butter and raw shea nuts in bulk. Organic and conventional grades, traceable sourcing and worldwide buyers.",
  },
  "/about": {
    name: "About Us",
    title: "About Us: Ghanaian Shea Supplier | Sirius Shea Butter",
    description: "Meet Sirius Shea Butter, a Ghana-based supplier connecting shea-producing communities in the north of the country with international buyers.",
  },
  "/what-we-do": {
    name: "What We Do",
    title: "Shea Sourcing, Processing & Sales | Sirius Shea Butter",
    description: "How we source, process, quality-check, pack and sell shea butter and shea nuts from northern Ghana to manufacturers, distributors and traders.",
  },
  "/products": {
    name: "Products",
    title: "Wholesale Shea Products from Ghana | Sirius Shea Butter",
    description: "Wholesale unrefined shea butter and raw shea nuts from Ghana for cosmetics, soap, food and ingredient buyers. Compare products and request a quote.",
  },
  "/products/shea-butter": {
    name: "Unrefined Shea Butter",
    title: "Bulk Unrefined Shea Butter from Ghana | Sirius Shea Butter",
    description: "Unrefined shea butter for sale in bulk from Ghana: organic and conventional grades, 30 kg cartons, typical minimum order 1.2 MT. Request a quote.",
    image: photo("photo-1573812461383-e5f8b759d12e"),
  },
  "/products/shea-nuts": {
    name: "Shea Nuts (Kernels)",
    title: "Raw Shea Nuts & Kernels in Bulk | Sirius Shea Butter",
    description: "Raw, dried shea nuts (kernels) from northern Ghana, sold in bulk for shea butter production, trading and industrial processing. Request a quote.",
    image: photo("photo-1600189020840-e9918c25269d"),
  },
  "/sustainability": {
    name: "Sustainability",
    title: "Responsible Shea Sourcing in Ghana | Sirius Shea Butter",
    description: "Our approach to responsible shea sourcing: working with women collectors, protecting shea parklands and building long-term supply in northern Ghana.",
  },
  "/insights": {
    name: "Insights",
    title: "Shea Industry Insights for Buyers | Sirius Shea Butter",
    description: "Guides and analysis for shea buyers: sourcing from West Africa, quality, processing, sustainability and the people behind the shea supply chain.",
  },
  "/contact": {
    name: "Contact",
    title: "Contact Our Shea Sales Team | Sirius Shea Butter",
    description: "Contact Sirius Shea Butter in Accra, Ghana, about bulk shea butter and shea nuts. Tell us your quantity, destination and product requirements.",
  },
  "/faq": {
    name: "FAQ",
    title: "Shea Supply FAQ: Orders & Shipping | Sirius Shea Butter",
    description: "Answers on minimum order quantity, packaging, shipping, organic certification, shelf life, samples and documents for bulk shea butter and shea nuts.",
  },
  "/request-a-quote": {
    name: "Request a Quote",
    title: "Request a Bulk Shea Butter Quote | Sirius Shea Butter",
    description: "Request pricing and availability for bulk unrefined shea butter or shea nuts from Ghana. Share your quantity, destination and delivery date.",
  },
  "/privacy-policy": {
    name: "Privacy Policy",
    title: "Privacy Policy | Sirius Shea Butter",
    description: "How Sirius Shea Butter Ltd collects, uses and protects the personal data you share through this website and its enquiry forms.",
  },
  "/terms": {
    name: "Terms of Use",
    title: "Terms of Use | Sirius Shea Butter",
    description: "The terms that apply when you use the Sirius Shea Butter website, including content, product information, liability and governing law.",
  },
};

/** Search-result versions of article titles and excerpts, kept within display limits. */
const articleMeta: Record<string, { title: string; description: string } | undefined> = {
  "ghana-shea-value-chain": {
    title: "Ghana's Shea Value Chain Explained | Sirius Shea Butter",
    description: "How shea moves from Ghana's parklands to international markets, who is involved at each stage, and what buyers should know about the supply chain.",
  },
  "women-shea-west-africa": {
    title: "Women in West Africa's Shea Industry | Sirius Shea Butter",
    description: "Women are the backbone of shea collection and processing across West Africa. Learn about their contribution and why it matters for buyers.",
  },
  "shea-parklands-matter": {
    title: "Why Shea Parklands Matter for Supply | Sirius Shea Butter",
    description: "Shea grows in farmed parklands, not plantations. See what threatens these landscapes, why bees matter and how buyers can support long-term supply.",
  },
  "shea-nut-to-butter": {
    title: "How Unrefined Shea Butter Is Made | Sirius Shea Butter",
    description: "From collection and boiling to roasting, kneading and filtering: how shea nuts become unrefined shea butter, and how each step affects quality.",
  },
  "sourcing-shea-internationally": {
    title: "How to Source Shea Butter from West Africa | Sirius",
    description: "A buyer's guide to sourcing bulk shea butter from West Africa: specifications, samples, permits, documents, shipping and questions for suppliers.",
  },
  "sustainable-sourcing-shea": {
    title: "Sustainable Shea Sourcing: Buyer's Guide | Sirius",
    description: "What responsible shea sourcing means in practice: fair pay for collectors, healthy parklands, certification, traceability and credible claims.",
  },
};

/** Every page that should be built and listed in the sitemap. */
export const pagePaths = [...Object.keys(pages), ...articles.map((a) => `/insights/${a.slug}`)];

const organization: JsonLd = {
  "@type": "Organization",
  "@id": ORG_ID,
  name: SITE_NAME,
  legalName: "Sirius Shea Butter Ltd",
  url: `${SITE_URL}/`,
  email: "info@siriusnaturals.com",
  telephone: ["+233541087863", "+13322507718"],
  address: { "@type": "PostalAddress", addressLocality: "Accra", addressCountry: "GH" },
};

function breadcrumbs(items: { name: string; path: string }[]): JsonLd {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

function pageJsonLd(path: string, page: Page): JsonLd[] {
  if (path === "/") {
    return [organization, { "@type": "WebSite", name: SITE_NAME, url: `${SITE_URL}/`, publisher: { "@id": ORG_ID } }];
  }
  const isProduct = path.startsWith("/products/");
  const parent = isProduct ? [{ name: "Products", path: "/products" }] : [];
  const items = [organization, breadcrumbs([{ name: "Home", path: "/" }, ...parent, { name: page.name, path }])];
  if (isProduct) {
    items.push({
      "@type": "Product",
      name: page.name,
      description: page.description,
      image: page.image,
      url: `${SITE_URL}${path}`,
      countryOfOrigin: { "@type": "Country", name: "Ghana" },
      brand: { "@type": "Brand", name: SITE_NAME },
    });
  }
  if (path === "/faq") {
    items.push({
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }
  return items;
}

export function getSeo(rawPath: string): Seo {
  // Treat "/about/" and "/about" as the same page.
  const path = rawPath.replace(/\/+$/, "") || "/";
  const canonical = `${SITE_URL}${path}`;

  const page = pages[path];
  if (page) {
    return {
      title: page.title,
      description: page.description,
      image: page.image ?? DEFAULT_IMAGE,
      type: "website",
      canonical,
      jsonLd: pageJsonLd(path, page),
    };
  }

  const article = articles.find((a) => `/insights/${a.slug}` === path);
  if (article) {
    const meta = articleMeta[article.slug] ?? { title: article.title, description: article.excerpt };
    const image = photo(article.img);
    return {
      ...meta,
      image,
      type: "article",
      canonical,
      jsonLd: [
        organization,
        breadcrumbs([
          { name: "Home", path: "/" },
          { name: "Insights", path: "/insights" },
          { name: article.title, path },
        ]),
        {
          "@type": "BlogPosting",
          headline: article.title,
          description: meta.description,
          image,
          datePublished: article.published,
          mainEntityOfPage: canonical,
          author: { "@id": ORG_ID },
          publisher: { "@id": ORG_ID },
        },
      ],
    };
  }

  return {
    title: "Page Not Found | Sirius Shea Butter",
    description: "This page could not be found.",
    image: DEFAULT_IMAGE,
    type: "website",
    jsonLd: [],
  };
}

export function headTags(path: string): HeadTag[] {
  const seo = getSeo(path);
  const meta = (key: "name" | "property", name: string, content: string): HeadTag => ({
    tag: "meta",
    attrs: { [key]: name, content },
  });

  const tags: HeadTag[] = [
    { tag: "title", attrs: {}, text: seo.title },
    meta("name", "description", seo.description),
    meta("property", "og:site_name", SITE_NAME),
    meta("property", "og:type", seo.type),
    meta("property", "og:title", seo.title),
    meta("property", "og:description", seo.description),
    meta("property", "og:image", seo.image),
    meta("name", "twitter:card", "summary_large_image"),
  ];
  if (seo.canonical) {
    tags.push(
      { tag: "link", attrs: { rel: "canonical", href: seo.canonical } },
      meta("property", "og:url", seo.canonical),
    );
  } else {
    tags.push(meta("name", "robots", "noindex"));
  }
  if (seo.jsonLd.length > 0) {
    tags.push({
      tag: "script",
      attrs: { type: "application/ld+json" },
      // Escaping "<" stops any text from closing the script element early.
      text: JSON.stringify({ "@context": "https://schema.org", "@graph": seo.jsonLd }).replace(/</g, "\\u003c"),
    });
  }
  return tags;
}
