"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import Image from "next/image";

const testimonials = [
  {
    quote:
      "James Sterling walked into that courtroom like he owned it. The prosecution had what everyone said was an airtight case against me. Three weeks later, I walked out a free man. Sterling didn't just defend me — he dismantled them.",
    author: "Michael T.",
    context: "Federal drug trafficking charge — Not Guilty",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
    rating: 5,
  },
  {
    quote:
      "When my CFO position and entire career were on the line over securities allegations, Catherine Voss knew exactly how the SEC thought — because she used to be them. She negotiated a resolution in 6 months that should have taken years.",
    author: "David R.",
    context: "Securities fraud investigation — All charges dropped",
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&q=80",
    rating: 5,
  },
  {
    quote:
      "I called Sterling & Associates at 3am after my arrest. Within 45 minutes, an attorney was at the police station. That immediate response made all the difference. They never once made me feel judged — only defended.",
    author: "Annalise P.",
    context: "DUI arrest — Case dismissed",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&q=80",
    rating: 5,
  },
  {
    quote:
      "Marcus Reeves has a gift. Watching him cross-examine the prosecution's forensic expert was like watching a chess grandmaster. The jury saw it. I never thought I'd hear 'not guilty' on a homicide charge, but he made it happen.",
    author: "Robert K.",
    context: "Manslaughter charge — Not Guilty",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80",
    rating: 5,
  },
  {
    quote:
      "The government seized $2.3 million from my business accounts without ever charging me with a crime. Sterling's team fought for 18 months and got everything back. They are relentless, brilliant, and I owe them everything.",
    author: "Elena S.",
    context: "Civil asset forfeiture — Full recovery",
    avatar: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=200&q=80",
    rating: 5,
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="testimonials" className="py-28 bg-[#0a0f1e] relative overflow-hidden">
      {/* Large decorative quote mark */}
      <div
        className="absolute top-16 left-1/2 -translate-x-1/2 font-display text-[300px] leading-none text-[#c9a84c]/3 select-none pointer-events-none font-bold"
        aria-hidden="true"
      >
        "
      </div>

      <div className="relative max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="font-body text-xs tracking-[0.4em] text-[#c9a84c] uppercase mb-4 block">
              Client Voices
            </span>
            <h2 className="font-display font-light text-5xl md:text-6xl text-[#e8e4da] mb-6">
              What Clients Say
            </h2>
            <div className="w-16 h-0.5 bg-gradient-to-r from-[#c9a84c] to-[#d4b86a] mx-auto" />
          </motion.div>
        </div>

        {/* Main testimonial */}
        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              {/* Stars */}
              <div className="flex justify-center gap-1 mb-8">
                {[...Array(testimonials[active].rating)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-[#c9a84c]" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <blockquote className="font-display text-2xl md:text-3xl text-[#e8e4da] leading-relaxed font-light italic mb-10">
                &ldquo;{testimonials[active].quote}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="flex flex-col items-center gap-3">
                <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-[#c9a84c]/30">
                  <Image
                    src={testimonials[active].avatar}
                    alt={testimonials[active].author}
                    width={56}
                    height={56}
                    className="w-full h-full object-cover grayscale"
                    unoptimized
                  />
                </div>
                <div>
                  <p className="font-body font-semibold text-[#e8e4da] text-sm">
                    {testimonials[active].author}
                  </p>
                  <p
                    className="font-body text-xs tracking-wider"
                    style={{ color: "#c9a84c" }}
                  >
                    {testimonials[active].context}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation dots */}
          <div className="flex justify-center gap-3 mt-12">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`transition-all duration-300 rounded-full ${
                  i === active
                    ? "w-8 h-2 bg-[#c9a84c]"
                    : "w-2 h-2 bg-[#1a2440] hover:bg-[#c9a84c]/40"
                }`}
                aria-label={`Testimonial ${i + 1}`}
              />
            ))}
          </div>

          {/* Navigation arrows */}
          <button
            onClick={() => setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
            className="absolute left-0 top-1/3 -translate-y-1/2 -translate-x-8 md:-translate-x-16 w-10 h-10 border border-[#1a2440] hover:border-[#c9a84c]/40 flex items-center justify-center text-[#6b6860] hover:text-[#c9a84c] transition-all duration-300"
            aria-label="Previous"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={() => setActive((prev) => (prev + 1) % testimonials.length)}
            className="absolute right-0 top-1/3 -translate-y-1/2 translate-x-8 md:translate-x-16 w-10 h-10 border border-[#1a2440] hover:border-[#c9a84c]/40 flex items-center justify-center text-[#6b6860] hover:text-[#c9a84c] transition-all duration-300"
            aria-label="Next"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Bottom row: mini cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-20">
          {[
            { label: "Google Reviews", rating: "5.0", count: "127 reviews", icon: "G" },
            { label: "Avvo Rating", rating: "10.0", count: "Superb", icon: "A" },
            { label: "Martindale-Hubbell", rating: "AV®", count: "Preeminent Rated", icon: "M" },
          ].map((badge) => (
            <motion.div
              key={badge.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 p-5 border border-[#1a2440] bg-[#0f1729]/50"
            >
              <div
                className="w-10 h-10 flex items-center justify-center font-display font-bold text-lg flex-shrink-0"
                style={{
                  background: "linear-gradient(135deg, #c9a84c, #d4b86a)",
                  color: "#060b16",
                }}
              >
                {badge.icon}
              </div>
              <div>
                <p className="font-body text-xs text-[#6b6860]">{badge.label}</p>
                <p className="font-display text-xl text-[#e8e4da]">{badge.rating}</p>
                <p className="font-body text-xs text-[#c9a84c]">{badge.count}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
