import { useState } from "react";
import { Link } from "react-router";
import { faqs } from "../data/faqs";

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="bg-[#FAF8F3]">
      <section className="pt-36 pb-16 bg-[#1A1A18]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-5">
            <span className="w-8 h-px bg-[#B8860B]" />
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#B8860B]">FAQ</span>
          </div>
          <h1 className="font-serif text-5xl lg:text-7xl text-white max-w-xl leading-tight">Shea supply: frequently asked questions.</h1>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-3xl mx-auto px-6">
          <div className="space-y-2">
            {faqs.map((faq, i) => (
              <div key={i} className="border border-[#D6CABB] overflow-hidden">
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  aria-expanded={open === i}
                  className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 hover:bg-[#F4EFE6] transition-colors"
                >
                  <span className="font-medium text-[15px] text-[#1A1A18]">{faq.q}</span>
                  <svg
                    width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"
                    className={`flex-shrink-0 text-[#B8860B] transition-transform ${open === i ? "rotate-180" : ""}`}
                  >
                    <path d="M6 9l6 6 6-6"/>
                  </svg>
                </button>
                {/* Kept in the HTML while collapsed so search engines can read it */}
                <div hidden={open !== i}>
                  <div className="px-6 pb-5 text-[14px] text-[#6B6356] leading-relaxed border-t border-[#D6CABB] pt-4">
                    {faq.a}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-[#2C4A3E] p-8 text-center">
            <h3 className="font-serif text-2xl text-white mb-3">Have a question not answered here?</h3>
            <p className="text-[14px] text-white/60 mb-6">Our team is happy to answer any specific questions about our products, sourcing and sales.</p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link to="/contact" className="bg-[#B8860B] text-white px-6 py-3 text-[13px] font-medium hover:bg-[#9A7209] transition-colors">Contact Us</Link>
              <Link to="/request-a-quote" className="border border-white/30 text-white px-6 py-3 text-[13px] font-medium hover:bg-white/10 transition-colors">Request a Quote</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
