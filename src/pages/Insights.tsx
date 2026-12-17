import { useState } from "react";
import { Link } from "react-router";
import { articles } from "../data/articles";

const cats = ["All", "Supply Chain", "Community", "Sustainability", "Shea Industry", "Market Insights"];

export default function Insights() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? articles : articles.filter(a => a.cat === active);

  return (
    <div className="bg-[#FAF8F3]">
      <section className="pt-36 pb-16 bg-[#1A1A18]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-5">
            <span className="w-8 h-px bg-[#B8860B]" />
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#B8860B]">Insights</span>
          </div>
          <h1 className="font-serif text-5xl lg:text-7xl text-white max-w-xl leading-tight mb-6">Shea industry insights for buyers.</h1>
          <p className="text-[16px] text-white/60 max-w-lg">Analysis, context and information for buyers and professionals in the shea and natural ingredients industry.</p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          {/* Category filter */}
          <div className="flex flex-wrap gap-2 mb-12">
            {cats.map(cat => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`text-[12px] uppercase tracking-widest px-4 py-2 transition-colors ${
                  active === cat
                    ? "bg-[#2C4A3E] text-white"
                    : "border border-[#D6CABB] text-[#6B6356] hover:border-[#2C4A3E] hover:text-[#1A1A18]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map(article => (
              <Link key={article.slug} to={`/insights/${article.slug}`} className="group block">
                <div className="overflow-hidden mb-5 h-52 bg-[#EDE4D3]">
                  <img
                    src={`https://images.unsplash.com/${article.img}?w=600&h=400&fit=crop&auto=format`}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-[10px] uppercase tracking-widest text-[#B8860B] font-medium">{article.cat}</span>
                  <span className="text-[10px] text-[#9B9180]">{article.date}</span>
                  <span className="text-[10px] text-[#9B9180]">· {article.readTime}</span>
                </div>
                <h2 className="font-serif text-[19px] text-[#1A1A18] mb-2 group-hover:text-[#2C4A3E] transition-colors leading-snug">{article.title}</h2>
                <p className="text-[13px] text-[#6B6356] leading-relaxed">{article.excerpt}</p>
                <div className="flex items-center gap-2 mt-4 text-[12px] text-[#2C4A3E] font-medium">
                  Read Article
                  <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
