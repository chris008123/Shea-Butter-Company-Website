import { Link, useParams } from "react-router";
import { articles } from "../data/articles";
import NotFound from "./NotFound";

export default function Article() {
  const { slug } = useParams<{ slug: string }>();
  const article = articles.find((a) => a.slug === slug);
  if (!article) return <NotFound />;

  return (
    <div className="bg-[#FAF8F3]">
      {/* Hero */}
      <section className="relative pt-36 pb-24 bg-[#1A1A18]">
        <div className="absolute inset-0 opacity-30">
          <img src={`https://images.unsplash.com/${article.img}?w=1400&h=700&fit=crop&auto=format`} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-4xl mx-auto px-6">
          <div className="text-[12px] text-white/40 mb-6">
            <Link to="/insights" className="hover:text-white/70 transition-colors">Insights</Link>
            <span className="mx-2">/</span>
            <span className="text-white/70">{article.cat}</span>
          </div>
          <div className="flex items-center gap-4 mb-5">
            <span className="text-[11px] uppercase tracking-widest text-[#B8860B] font-medium">{article.cat}</span>
            <span className="text-[11px] text-white/40">{article.date}</span>
            <span className="text-[11px] text-white/40">· {article.readTime}</span>
          </div>
          <h1 className="font-serif text-4xl lg:text-6xl text-white leading-tight">{article.title}</h1>
        </div>
      </section>

      {/* Body */}
      <section className="py-20">
        <div className="max-w-3xl mx-auto px-6">
          <div className="space-y-6 mb-16">
            {article.body.map((block, i) => typeof block !== "string" ? (
              <h2 key={i} className="font-serif text-2xl text-[#1A1A18] pt-4">{block.heading}</h2>
            ) : (
              <p key={i} className={`leading-relaxed text-[#4A4540] ${i === 0 ? "text-[18px] text-[#1A1A18] font-medium" : "text-[16px]"}`}>
                {block}
              </p>
            ))}
          </div>

          {article.sources && (
            <div className="mb-16">
              <h2 className="text-[11px] uppercase tracking-widest text-[#B8860B] font-medium mb-4">Sources</h2>
              <ul className="space-y-2">
                {article.sources.map((source) => (
                  <li key={source.url} className="text-[13px] text-[#6B6356]">
                    <a href={source.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-[#2C4A3E] transition-colors">{source.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="border-t border-[#D6CABB] pt-10">
            <div className="bg-[#2C4A3E] p-8">
              <h3 className="font-serif text-2xl text-white mb-3">Interested in sourcing shea from Ghana?</h3>
              <p className="text-[14px] text-white/60 mb-6">Our team is available to discuss your requirements, whether you are looking for shea butter, shea nuts, or exploring a long-term supply arrangement.</p>
              <div className="flex flex-wrap gap-3">
                <Link to="/request-a-quote" className="bg-[#B8860B] text-white px-6 py-3 text-[13px] font-medium hover:bg-[#9A7209] transition-colors">Request a Quote</Link>
                <Link to="/contact" className="border border-white/30 text-white px-6 py-3 text-[13px] font-medium hover:bg-white/10 transition-colors">Contact Our Team</Link>
              </div>
            </div>
          </div>

          <div className="mt-12">
            <Link to="/insights" className="inline-flex items-center gap-2 text-[13px] text-[#2C4A3E] font-medium hover:text-[#B8860B] transition-colors">
              <svg width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
              Back to Insights
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
