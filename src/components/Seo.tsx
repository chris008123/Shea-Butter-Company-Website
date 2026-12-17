import { useEffect } from "react";
import { useLocation } from "react-router";
import { headTags } from "../seo";

const MANAGED =
  'title, meta[name="description"], meta[name="robots"], meta[name^="twitter:"], meta[property^="og:"], link[rel="canonical"], script[type="application/ld+json"]';

/** Keeps the document head in step with the page as visitors move around the site. */
export default function Seo() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.head.querySelectorAll(MANAGED).forEach((el) => el.remove());
    for (const { tag, attrs, text } of headTags(pathname)) {
      const el = document.createElement(tag);
      for (const [name, value] of Object.entries(attrs)) el.setAttribute(name, value);
      if (text) el.textContent = text;
      document.head.append(el);
    }
  }, [pathname]);

  return null;
}
