"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1920&q=80"
          alt="Law firm interior"
          fill
          className="object-cover object-center opacity-20"
          priority
          unoptimized
        />
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#060b16] via-[#060b16]/80 to-[#060b16]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#060b16]/70 via-transparent to-[#060b16]/50" />
      </div>

      {/* Subtle grain texture */}
      <div
        className="absolute inset-0 z-0 opacity-30"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.08'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "150px 150px",
        }}
      />

      {/* Decorative vertical lines */}
      <div className="absolute left-12 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#c9a84c]/20 to-transparent hidden lg:block" />
      <div className="absolute right-12 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#c9a84c]/20 to-transparent hidden lg:block" />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center justify-center gap-4 mb-8"
        >
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#c9a84c]" />
          <span className="font-body text-xs tracking-[0.4em] text-[#c9a84c] uppercase">
            Criminal Defense Excellence Since 1998
          </span>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#c9a84c]" />
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="font-display font-light text-6xl md:text-7xl lg:text-8xl xl:text-9xl leading-[0.9] tracking-tight mb-6"
        >
          <span className="block text-[#e8e4da]">When Your</span>
          <span
            className="block italic"
            style={{
              background: "linear-gradient(135deg, #d4b86a 0%, #c9a84c 40%, #e8d5a0 70%, #c9a84c 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Freedom
          </span>
          <span className="block text-[#e8e4da]">Is at Stake</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65 }}
          className="font-body text-lg md:text-xl text-[#a8a49a] max-w-2xl mx-auto mb-12 leading-relaxed font-light"
        >
          Sterling &amp; Associates delivers aggressive, intelligent criminal defense.
          With over 25 years in the courtroom and 1,200+ cases won, we stand
          between you and the full weight of the prosecution.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.85 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <a
            href="#contact"
            className="group relative inline-flex items-center gap-3 px-10 py-4 bg-[#c9a84c] text-[#060b16] font-body font-bold text-sm tracking-widest uppercase overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(201,168,76,0.35)]"
          >
            <span className="relative z-10">Free Consultation</span>
            <svg className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
            <div className="absolute inset-0 bg-[#d4b86a] translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-300" />
          </a>

          <a
            href="#results"
            className="inline-flex items-center gap-3 px-10 py-4 border border-[#e8e4da]/30 text-[#e8e4da] font-body text-sm tracking-widest uppercase hover:border-[#c9a84c]/60 hover:text-[#c9a84c] transition-all duration-300"
          >
            Our Case Results
          </a>
        </motion.div>

        {/* Trust Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.1 }}
          className="flex flex-wrap items-center justify-center gap-8 md:gap-12"
        >
          {[
            { value: "1,200+", label: "Cases Won" },
            { value: "25+", label: "Years Experience" },
            { value: "98%", label: "Client Satisfaction" },
            { value: "24/7", label: "Availability" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col items-center">
              <span
                className="font-display font-semibold text-2xl"
                style={{
                  background: "linear-gradient(135deg, #d4b86a, #c9a84c)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {stat.value}
              </span>
              <span className="font-body text-xs tracking-[0.2em] text-[#6b6860] uppercase mt-1">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a0f1e] to-transparent" />

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-body text-[10px] tracking-[0.3em] text-[#6b6860] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          className="w-px h-8 bg-gradient-to-b from-[#c9a84c]/50 to-transparent"
        />
      </motion.div>
    </section>
  );
}
