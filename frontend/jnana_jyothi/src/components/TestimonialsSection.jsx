import React, { useState, useEffect } from "react";
import { fetchTestimonials } from "../api/api";

export default function TestimonialsSection(){
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    fetchTestimonials().then(res => setTestimonials(res.data)).catch(err => console.error(err));
  },[]);

  return (
    <section className="py-12">
      <h2 className="text-2xl font-semibold mb-6">What students say</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {testimonials.map(t => (
          <div key={t.id} className="p-6 bg-white rounded-xl shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <img src={t.avatar_url || `https://ui-avatars.com/api/?name=${encodeURIComponent(t.name)}&background=E2B714&color=ffffff`} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
              <div>
                <div className="font-semibold">{t.name}</div>
                <div className="text-sm text-slate-500">{t.rating} ★</div>
              </div>
            </div>
            <p className="text-slate-700">{t.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
