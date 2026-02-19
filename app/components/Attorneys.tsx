"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const attorneys = [
  {
    name: "James R. Sterling",
    title: "Founding Partner",
    specialty: "Federal Criminal Defense & Appeals",
    experience: "30 Years",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&q=80",
    credentials: ["Harvard Law, J.D. 1994", "Former AUSA, SDNY", "AV Preeminent® Rated"],
    bio: "James Sterling founded the firm after serving as an Assistant U.S. Attorney in the Southern District of New York, where he prosecuted major RICO and narcotics cases. He brings unparalleled insight into federal prosecution strategy.",
  },
  {
    name: "Catherine M. Voss",
    title: "Senior Partner",
    specialty: "White Collar & Securities Fraud",
    experience: "22 Years",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80",
    credentials: ["Yale Law, J.D. 2002", "SEC Enforcement Background", "Top 100 Trial Lawyers"],
    bio: "Catherine leads our white collar practice with a background in SEC enforcement. Her intimate understanding of regulatory agencies makes her uniquely effective at negotiating with federal prosecutors and protecting executive clients.",
  },
  {
    name: "Marcus D. Reeves",
    title: "Partner",
    specialty: "Violent Crime & Jury Trials",
    experience: "18 Years",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&q=80",
    credentials: ["Georgetown Law, J.D. 2006", "Board Certified, Criminal Law", "Super Lawyers® 2019–2024"],
    bio: "Marcus is the firm's most decorated trial attorney, with 14 jury acquittals in homicide cases. His commanding courtroom presence and ability to connect with jurors has made him one of the most sought-after trial lawyers in the region.",
  },
  {
    name: "Priya K. Anand",
    title: "Associate Partner",
    specialty: "Cybercrime & Digital Evidence",
    experience: "10 Years",
    image: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=600&q=80",
    credentials: ["MIT (B.S. CS)", "Stanford Law, J.D. 2014", "Certified Digital Forensics Expert"],
    bio: "Priya is a rare attorney with a computer science background, making her indispensable in cybercrime cases. She speaks the language of digital evidence and cross-examines forensic experts with technical precision.",
  },
];

export default function Attorneys() {
  return (
    <section id="attorneys" className="py-28 bg-[#060b16] relative overflow-hidden">
      {/* Background texture */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `repeating-linear-gradient(
            45deg,
            rgba(201,168,76,0.8) 0px,
            rgba(201,168,76,0.8) 1px,
            transparent 1px,
            transparent 60px
          )`,
        }}
      />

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
              Meet the Team
            </span>
            <h2 className="font-display font-light text-5xl md:text-6xl text-[#e8e4da] mb-6">
              Our Attorneys
            </h2>
            <div className="w-16 h-0.5 bg-gradient-to-r from-[#c9a84c] to-[#d4b86a] mx-auto mb-6" />
            <p className="font-body text-[#a8a49a] max-w-2xl mx-auto text-lg leading-relaxed">
              Each attorney at Sterling &amp; Associates was selected for their
              exceptional track record and specialization in criminal defense.
            </p>
          </motion.div>
        </div>

        {/* Attorneys Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {attorneys.map((attorney, i) => (
            <motion.div
              key={attorney.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className="group relative"
            >
              {/* Card */}
              <div className="relative overflow-hidden bg-[#0f1729] border border-[#1a2440] group-hover:border-[#c9a84c]/30 transition-colors duration-500">
                {/* Photo */}
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    src={attorney.image}
                    alt={attorney.name}
                    fill
                    className="object-cover object-top grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                    unoptimized
                  />
                  {/* Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f1729] via-[#0f1729]/20 to-transparent" />

                  {/* Experience badge */}
                  <div className="absolute top-4 right-4 bg-[#c9a84c] px-3 py-1.5 text-center">
                    <span className="font-body text-xs font-bold text-[#060b16] tracking-wider block">
                      {attorney.experience}
                    </span>
                  </div>

                  {/* Hover: Bio overlay */}
                  <div className="absolute inset-0 bg-[#0f1729]/95 flex items-center justify-center p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <p className="font-body text-sm text-[#a8a49a] leading-relaxed text-center">
                      {attorney.bio}
                    </p>
                  </div>
                </div>

                {/* Info */}
                <div className="p-6">
                  <h3 className="font-display font-semibold text-xl text-[#e8e4da] mb-1">
                    {attorney.name}
                  </h3>
                  <p
                    className="font-body text-xs font-semibold tracking-[0.15em] uppercase mb-1"
                    style={{ color: "#c9a84c" }}
                  >
                    {attorney.title}
                  </p>
                  <p className="font-body text-sm text-[#6b6860] mb-4">
                    {attorney.specialty}
                  </p>

                  {/* Divider */}
                  <div className="w-full h-px bg-[#1a2440] mb-4" />

                  {/* Credentials */}
                  <ul className="space-y-1.5">
                    {attorney.credentials.map((cred) => (
                      <li key={cred} className="flex items-start gap-2">
                        <svg className="w-3 h-3 text-[#c9a84c] mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span className="font-body text-xs text-[#6b6860]">{cred}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
