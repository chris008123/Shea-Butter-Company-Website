import { Link } from "react-router";

export default function NotFound() {
  return (
    <section className="pt-36 pb-24 bg-[#1A1A18] min-h-[70vh]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-3 mb-5">
          <span className="w-8 h-px bg-[#B8860B]" />
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#B8860B]">404</span>
        </div>
        <h1 className="font-serif text-5xl lg:text-7xl text-white max-w-2xl leading-tight mb-6">Page not found.</h1>
        <p className="text-[16px] text-white/60 max-w-lg mb-8">The page may have moved, or the address may be mistyped.</p>
        <div className="flex flex-wrap gap-4">
          <Link to="/" className="bg-[#B8860B] text-white px-7 py-3.5 text-[14px] font-medium hover:bg-[#9A7209] transition-colors">Return Home</Link>
          <Link to="/products" className="border border-white/30 text-white px-7 py-3.5 text-[14px] font-medium hover:bg-white/10 transition-colors">View Products</Link>
        </div>
      </div>
    </section>
  );
}
