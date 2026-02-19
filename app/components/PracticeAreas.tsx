"use client";

import { motion, Variants } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const practices = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
      </svg>
    ),
    title: "Federal Criminal Defense",
    description:
      "Navigating the complexities of federal prosecution with precision. We defend against all federal charges with resources and experience to match.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: "White Collar Crime",
    description:
      "Fraud, embezzlement, insider trading. We protect professionals and executives from career-ending charges with sophisticated legal strategy.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Violent Crime Defense",
    description:
      "Assault, homicide, armed robbery. When the stakes are highest, our courtroom veterans mount the most aggressive defense possible.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Drug Offenses",
    description:
      "Possession, trafficking, manufacturing. We challenge unlawful searches, faulty evidence, and prosecutorial overreach at every turn.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    title: "DUI / DWI Defense",
    description:
      "We contest breathalyzer accuracy, field sobriety procedures, and stop legality. Many DUI charges are beatable with the right defense.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17H3a2 2 0 01-2-2V5a2 2 0 012-2h14a2 2 0 012 2v10a2 2 0 01-2 2h-2" />
      </svg>
    ),
    title: "Cybercrime Defense",
    description:
      "Hacking, identity theft, CSAM charges. Digital evidence is complex and often contested. We bring forensic experts to your defense.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    title: "Asset Forfeiture",
    description:
      "The government can seize your property without a conviction. We fight to recover and protect your assets through every available legal channel.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    title: "Appeals & Post-Conviction",
    description:
      "A conviction is not the end. Our appellate team identifies trial errors, Brady violations, and constitutional issues to overturn unjust verdicts.",
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

export default function PracticeAreas() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="practice-areas" className="py-28 bg-[#0a0f1e] relative">
      {/* Subtle pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `repeating-linear-gradient(
            0deg,
            transparent,
            transparent 60px,
            rgba(201,168,76,0.5) 60px,
            rgba(201,168,76,0.5) 61px
          ), repeating-linear-gradient(
            90deg,
            transparent,
            transparent 60px,
            rgba(201,168,76,0.5) 60px,
            rgba(201,168,76,0.5) 61px
          )`,
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="font-body text-xs tracking-[0.4em] text-[#c9a84c] uppercase mb-4 block">
              Our Expertise
            </span>
            <h2 className="font-display font-light text-5xl md:text-6xl text-[#e8e4da] mb-6">
              Practice Areas
            </h2>
            <div className="w-16 h-0.5 bg-gradient-to-r from-[#c9a84c] to-[#d4b86a] mx-auto mb-6" />
            <p className="font-body text-[#a8a49a] max-w-2xl mx-auto text-lg leading-relaxed">
              We handle the full spectrum of criminal charges — from misdemeanors to
              capital cases — with the same relentless commitment to your defense.
            </p>
          </motion.div>
        </div>

        {/* Cards Grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0.5"
        >
          {practices.map((practice) => (
            <motion.div
              key={practice.title}
              variants={cardVariants}
              className="group relative bg-[#0f1729] border border-[#1a2440] hover:border-[#c9a84c]/40 p-8 transition-all duration-500 hover:bg-[#1a2440]/50 cursor-pointer"
            >
              {/* Gold top accent on hover */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#c9a84c] to-[#d4b86a] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Icon */}
              <div className="text-[#c9a84c] mb-5 group-hover:scale-110 transition-transform duration-300">
                {practice.icon}
              </div>

              {/* Title */}
              <h3 className="font-display font-medium text-xl text-[#e8e4da] mb-3 group-hover:text-[#c9a84c] transition-colors duration-300">
                {practice.title}
              </h3>

              {/* Description */}
              <p className="font-body text-sm text-[#6b6860] leading-relaxed group-hover:text-[#a8a49a] transition-colors duration-300">
                {practice.description}
              </p>

              {/* Arrow */}
              <div className="mt-6 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-[-8px] group-hover:translate-x-0">
                <svg className="w-4 h-4 text-[#c9a84c]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
