import React from "react";
import { Link } from "react-router-dom";

export default function Hero(){
  return (
    <section className="hero-bg text-white pt-20 pb-20">
  {/* decorative layers */}
  <div className="hero-glow" aria-hidden="true"></div>
  <div className="hero-mandala" aria-hidden="true"></div>

  <div className="hero-content max-w-5xl mx-auto px-6 text-center">
    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif leading-tight mb-6 text-white drop-shadow-[0_6px_18px_rgba(0,0,0,0.6)]">
      Awaken Your Inner Wisdom
    </h1>

    <p className="max-w-3xl mx-auto text-slate-200 text-base sm:text-lg md:text-xl leading-relaxed mb-8">
      Discover the sacred sciences of{" "}
      <span className="text-amber-400 font-semibold">Jyothishya</span>,{" "}
      <span className="text-amber-400 font-semibold">Handwriting Mastery</span>, and{" "}
      <span className="text-amber-400 font-semibold">Ghandari Vidya</span> — taught in a modern, peaceful way.
    </p>

    <div className="flex flex-col sm:flex-row gap-4 justify-center">
      <a href="#courses" onClick={(e) => {
        e.preventDefault();
        document.querySelector('#courses')?.scrollIntoView({ behavior: 'smooth' });
        }}  className ="inline-block bg-amber-400 text-slate-900 font-medium px-6 py-3 rounded-xl shadow-lg hover:brightness-95 transition">
        Join Training
        </a>
      <Link to="/about" className="inline-block border border-amber-300 text-amber-300 px-6 py-3 rounded-xl hover:bg-white/5 transition">
        Learn More
      </Link>
    </div>
  </div>
</section>
  );
}
