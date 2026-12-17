# SEO design: Sirius Shea Butter

**Why:** overseas bulk buyers should find the site in search and request a quote. Approved in conversation on 2026-12-17.

**Goals**
- Indexable site: no `noindex`, permissive robots.txt, sitemap.
- Every page opens directly with its text in the HTML; unknown addresses return a real 404.
- Unique title, description, canonical and share preview per page.
- Structured data: Organization, WebSite, Product, BlogPosting, FAQPage, BreadcrumbList.
- Clearer main headings; same visual design.
- The four placeholder Insights articles written in full, from sourced general knowledge.
- Company copy says "selling", not "exporting" (added 2026-12-17).
- "Sirius Shea Butter Ltd" everywhere; footer +1 link dials the +1 number.

**Non-goals:** redesign, analytics, paid search, ranking guarantees.
**Anti-goals:** invented company claims, prices, reviews or certifications; backdated new articles.

**Constraints:** no new dependencies; keep the Figma Make plugins working; live origin is `https://www.siriusnaturals.com` on Vercel.

**Approaches**
1. *Render each route to HTML during the build* (chosen): works on static hosting, complete HTML for every crawler.
2. Rewrite all addresses to the homepage and set tags in the browser: smallest change, but pages still arrive empty and bad addresses return 200.
3. Move to a server-rendered framework: most capable, but a rewrite for a 19-page brochure site.
