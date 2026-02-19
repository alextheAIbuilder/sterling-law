"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const reasons = [
  {
    number: "01",
    title: "Aggressive Courtroom Advocacy",
    description:
      "We don't settle for plea deals when acquittal is achievable. Our attorneys go to trial when necessary, and we win. Our courtroom reputation precedes us with prosecutors who know we fight.",
  },
  {
    number: "02",
    title: "Former Prosecutors on Your Side",
    description:
      "Our team includes former assistant district attorneys who understand how the other side thinks. We anticipate prosecution strategy and dismantle it before trial.",
  },
  {
    number: "03",
    title: "24/7 Immediate Response",
    description:
      "Arrests happen at 2am. Legal crises don't wait for business hours. A senior attorney is always reachable — day or night — to take your call and act immediately.",
  },
  {
    number: "04",
    title: "Confidential, Judgment-Free Counsel",
    description:
      "Attorney-client privilege is sacred. You can tell us everything without fear. We are here to defend you, not judge you — and that begins from the very first conversation.",
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="py-28 bg-[#060b16] relative overflow-hidden">
      {/* Decorative background circle */}
      <div className="absolute -right-64 top-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-[#c9a84c]/5" />
      <div className="absolute -right-48 top-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-[#c9a84c]/5" />
      <div className="absolute -left-64 bottom-0 w-[500px] h-[500px] rounded-full border border-[#c9a84c]/5" />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative aspect-[4/5] max-w-md mx-auto lg:mx-0">
              {/* Gold frame offset */}
              <div className="absolute -top-4 -left-4 right-4 bottom-4 border border-[#c9a84c]/30" />
              <div className="relative overflow-hidden h-full">
                <Image
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80"
                  alt="Lead attorney"
                  fill
                  className="object-cover object-top grayscale hover:grayscale-0 transition-all duration-700"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060b16]/60 to-transparent" />
              </div>

              {/* Floating badge */}
              <div className="absolute -bottom-6 -right-6 bg-[#c9a84c] px-6 py-4 text-center">
                <div className="font-display font-bold text-3xl text-[#060b16]">25+</div>
                <div className="font-body text-xs tracking-widest text-[#060b16]/80 uppercase">Years</div>
              </div>
            </div>
          </motion.div>

          {/* Right: Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="mb-12"
            >
              <span className="font-body text-xs tracking-[0.4em] text-[#c9a84c] uppercase mb-4 block">
                The Sterling Difference
              </span>
              <h2 className="font-display font-light text-5xl md:text-6xl text-[#e8e4da] mb-6">
                Why Clients Choose Us
              </h2>
              <div className="w-16 h-0.5 bg-gradient-to-r from-[#c9a84c] to-[#d4b86a] mb-6" />
              <p className="font-body text-[#a8a49a] text-lg leading-relaxed">
                Not all criminal defense is equal. When the government brings the
                full weight of its resources against you, you need attorneys who have
                stood in those courtrooms before — and won.
              </p>
            </motion.div>

            {/* Reasons */}
            <div className="space-y-8">
              {reasons.map((reason, i) => (
                <motion.div
                  key={reason.number}
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.12 }}
                  className="flex gap-6 group"
                >
                  <div className="flex-shrink-0">
                    <span
                      className="font-display font-light text-4xl leading-none"
                      style={{
                        background: "linear-gradient(135deg, #c9a84c, #d4b86a)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                      }}
                    >
                      {reason.number}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display font-medium text-xl text-[#e8e4da] mb-2 group-hover:text-[#c9a84c] transition-colors duration-300">
                      {reason.title}
                    </h3>
                    <p className="font-body text-sm text-[#6b6860] leading-relaxed">
                      {reason.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.a
              href="#contact"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-10 inline-flex items-center gap-3 px-8 py-4 bg-transparent border border-[#c9a84c] text-[#c9a84c] font-body text-sm font-semibold tracking-widest uppercase hover:bg-[#c9a84c] hover:text-[#060b16] transition-all duration-300 group"
            >
              Schedule Your Free Consultation
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}
