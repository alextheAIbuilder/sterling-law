"use client";

import { motion, useInView, useMotionValue, useSpring, animate } from "framer-motion";
import { useEffect, useRef } from "react";

interface CounterProps {
  from: number;
  to: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
}

function Counter({ from, to, suffix = "", prefix = "", decimals = 0 }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  useEffect(() => {
    if (!isInView || !ref.current) return;
    const controls = animate(from, to, {
      duration: 2.5,
      ease: "easeOut",
      onUpdate(value) {
        if (ref.current) {
          ref.current.textContent =
            prefix + value.toFixed(decimals) + suffix;
        }
      },
    });
    return () => controls.stop();
  }, [isInView, from, to, suffix, prefix, decimals]);

  return (
    <span ref={ref}>
      {prefix}
      {from}
      {suffix}
    </span>
  );
}

const stats = [
  {
    value: 1200,
    suffix: "+",
    label: "Cases Won",
    description: "Successfully defended or dismissed across all charge types",
  },
  {
    value: 25,
    suffix: "+",
    label: "Years in Practice",
    description: "Deep courtroom experience and prosecutorial insight",
  },
  {
    value: 98,
    suffix: "%",
    label: "Client Satisfaction",
    description: "Based on post-case client surveys and reviews",
  },
  {
    value: 8,
    suffix: "",
    prefix: "$",
    suffix2: "M+",
    label: "Assets Recovered",
    description: "Wrongfully seized property returned to our clients",
  },
];

const caseHighlights = [
  {
    charge: "First-Degree Murder",
    outcome: "Not Guilty",
    detail: "State v. [Redacted] — Jury acquittal after 3-week trial",
  },
  {
    charge: "Federal Drug Trafficking",
    outcome: "Dismissed",
    detail: "Evidence suppressed due to unlawful search and seizure",
  },
  {
    charge: "White Collar Fraud",
    outcome: "Not Guilty",
    detail: "$4.2M fraud charges — complete acquittal on all counts",
  },
  {
    charge: "RICO Conspiracy",
    outcome: "Reduced",
    detail: "18 counts reduced to 2 minor charges via expert negotiation",
  },
];

export default function Results() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="results" className="py-28 relative overflow-hidden" ref={sectionRef}>
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0f1e] via-[#0f1729] to-[#0a0f1e]" />

      {/* Gold glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-[#c9a84c]/3 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="font-body text-xs tracking-[0.4em] text-[#c9a84c] uppercase mb-4 block">
              Proven Performance
            </span>
            <h2 className="font-display font-light text-5xl md:text-6xl text-[#e8e4da] mb-6">
              Results That Speak
            </h2>
            <div className="w-16 h-0.5 bg-gradient-to-r from-[#c9a84c] to-[#d4b86a] mx-auto mb-6" />
            <p className="font-body text-[#a8a49a] max-w-xl mx-auto text-lg">
              Numbers tell part of the story. The rest is told in lives rebuilt and
              freedom restored.
            </p>
          </motion.div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px mb-24 bg-[#1a2440]/40">
          {[
            { from: 0, to: 1200, suffix: "+", label: "Cases Won", desc: "Successfully defended or dismissed" },
            { from: 0, to: 25, suffix: "+", label: "Years Experience", desc: "Courtroom expertise since 1998" },
            { from: 0, to: 98, suffix: "%", label: "Client Satisfaction", desc: "Post-case surveys & reviews" },
            { from: 0, to: 8, prefix: "$", suffix: "M+", label: "Assets Recovered", desc: "Wrongfully seized property returned" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="bg-[#0f1729] p-10 text-center group hover:bg-[#1a2440]/60 transition-colors duration-500"
            >
              <div
                className="font-display font-light text-5xl lg:text-6xl mb-3"
                style={{
                  background: "linear-gradient(135deg, #d4b86a, #c9a84c, #e8d5a0)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                <Counter
                  from={stat.from}
                  to={stat.to}
                  suffix={stat.suffix || ""}
                  prefix={stat.prefix || ""}
                />
              </div>
              <h3 className="font-display font-medium text-lg text-[#e8e4da] mb-2">
                {stat.label}
              </h3>
              <p className="font-body text-xs text-[#6b6860] leading-relaxed">{stat.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Case Highlights */}
        <div>
          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-display text-3xl text-center text-[#e8e4da] mb-12 font-light"
          >
            Notable Case Outcomes
          </motion.h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {caseHighlights.map((c, i) => (
              <motion.div
                key={c.charge}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="flex items-start gap-6 p-6 border border-[#1a2440] bg-[#0f1729]/50 hover:border-[#c9a84c]/30 transition-colors duration-300 group"
              >
                <div className="flex-shrink-0 w-1 self-stretch bg-gradient-to-b from-[#c9a84c] to-[#d4b86a] rounded-full" />
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <span className="font-display text-lg text-[#e8e4da] font-medium">
                      {c.charge}
                    </span>
                    <span
                      className="flex-shrink-0 font-body text-xs font-bold tracking-widest uppercase px-3 py-1"
                      style={{
                        background: "rgba(201,168,76,0.15)",
                        color: "#c9a84c",
                        border: "1px solid rgba(201,168,76,0.3)",
                      }}
                    >
                      {c.outcome}
                    </span>
                  </div>
                  <p className="font-body text-sm text-[#6b6860]">{c.detail}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center font-body text-xs text-[#6b6860] mt-6"
          >
            * Client names redacted to protect attorney-client privilege.
            Past results do not guarantee future outcomes.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
