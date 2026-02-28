"use client";

import useEmblaCarousel from "embla-carousel-react";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "Snappy Tales' engineering team didn't just write code; they architected a solution that scaled effortlessly from 10k to 1M users.",
    author: "Alex Chen",
    role: "CTO at FinScale",
    image: "/images/avatar/avatar1.png"
  },
  {
    quote: "The cleanest codebase I've ever inherited. Their documentation and testing standards are world-class.",
    author: "Sarah Jenkins",
    role: "Lead Developer at HealthFlow",
    image: "/images/avatar/avatar2.png"
  },
  {
    quote: "We launched our MVP in 6 weeks instead of 12. The velocity was incredible without sacrificing quality.",
    author: "Michael Ross",
    role: "Founder at EduTech",
    image: "/images/avatar/avatar3.png"
  }
];

export default function DeveloperTestimonialCarousel() {
  const [emblaRef] = useEmblaCarousel({ align: "start", loop: true });

  return (
    <section className="py-24 bg-[#0A0A0A] text-white">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold mb-12 text-center">What <span className="text-[#F4C906]">Tech Leaders</span> Say</h2>
        
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-8">
            {testimonials.map((t, i) => (
              <div key={i} className="flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33%] min-w-0">
                <div className="bg-[#111] p-8 rounded-2xl border border-white/5 h-full flex flex-col relative">
                  <Quote className="text-[#F4C906]/20 w-16 h-16 absolute top-6 right-6" />
                  <p className="text-gray-300 text-lg mb-8 flex-grow relative z-10">"{t.quote}"</p>
                  <div className="flex items-center gap-4 mt-auto">
                    <div className="w-12 h-12 rounded-full bg-gray-700 overflow-hidden">
                       <img src={t.image} alt={t.author} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <div className="font-bold text-white">{t.author}</div>
                      <div className="text-sm text-[#F4C906]">{t.role}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
