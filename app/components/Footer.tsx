"use client";

import { motion } from "framer-motion";

const practiceLinks = [
  "Federal Criminal Defense",
  "White Collar Crime",
  "Violent Crime Defense",
  "Drug Offenses",
  "DUI / DWI",
  "Cybercrime",
  "Asset Forfeiture",
  "Appeals",
];

const firmLinks = [
  { label: "About the Firm", href: "#" },
  { label: "Our Attorneys", href: "#attorneys" },
  { label: "Case Results", href: "#results" },
  { label: "Client Testimonials", href: "#testimonials" },
  { label: "Blog & Resources", href: "#" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#060b16] border-t border-[#1a2440]">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <div
                className="font-display font-semibold text-2xl tracking-wider mb-1"
                style={{
                  background: "linear-gradient(135deg, #d4b86a 0%, #c9a84c 50%, #a8882e 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                STERLING
              </div>
              <div className="font-body text-[10px] tracking-[0.35em] text-[#a8a49a] uppercase">
                &amp; Associates — Criminal Defense
              </div>
            </div>

            <p className="font-body text-sm text-[#6b6860] leading-relaxed mb-6">
              Elite criminal defense representation since 1998. Serving clients
              across New York, New Jersey, and federal courts nationwide.
            </p>

            <div className="space-y-2">
              <a
                href="tel:+12125550193"
                className="flex items-center gap-3 font-body text-sm text-[#a8a49a] hover:text-[#c9a84c] transition-colors group"
              >
                <svg className="w-4 h-4 text-[#c9a84c]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                (212) 555-0193
              </a>
              <a
                href="mailto:defense@sterling-law.com"
                className="flex items-center gap-3 font-body text-sm text-[#a8a49a] hover:text-[#c9a84c] transition-colors group"
              >
                <svg className="w-4 h-4 text-[#c9a84c]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                defense@sterling-law.com
              </a>
            </div>
          </div>

          {/* Practice Areas */}
          <div>
            <h4 className="font-body text-xs tracking-[0.3em] text-[#c9a84c] uppercase mb-6">
              Practice Areas
            </h4>
            <ul className="space-y-3">
              {practiceLinks.map((item) => (
                <li key={item}>
                  <a
                    href="#practice-areas"
                    className="font-body text-sm text-[#6b6860] hover:text-[#a8a49a] transition-colors duration-200"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Firm Links */}
          <div>
            <h4 className="font-body text-xs tracking-[0.3em] text-[#c9a84c] uppercase mb-6">
              The Firm
            </h4>
            <ul className="space-y-3">
              {firmLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="font-body text-sm text-[#6b6860] hover:text-[#a8a49a] transition-colors duration-200"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA block */}
          <div>
            <h4 className="font-body text-xs tracking-[0.3em] text-[#c9a84c] uppercase mb-6">
              Free Consultation
            </h4>
            <p className="font-body text-sm text-[#6b6860] leading-relaxed mb-6">
              Don&apos;t face this alone. Our attorneys are available around the clock
              to take your call and start protecting your rights immediately.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 border border-[#c9a84c] text-[#c9a84c] font-body text-xs font-bold tracking-widest uppercase hover:bg-[#c9a84c] hover:text-[#060b16] transition-all duration-300 w-full justify-center"
            >
              Contact Us Now
            </a>

            {/* Office hours */}
            <div className="mt-6 p-4 border border-[#1a2440] bg-[#0f1729]/50">
              <p className="font-body text-xs text-[#c9a84c] font-semibold tracking-wider uppercase mb-2">
                Office Hours
              </p>
              <p className="font-body text-xs text-[#6b6860]">Mon–Fri: 8:00 AM – 8:00 PM</p>
              <p className="font-body text-xs text-[#6b6860]">Sat–Sun: By Appointment</p>
              <p className="font-body text-xs text-[#c9a84c] mt-2 font-semibold">
                Emergency: 24/7 Hotline Available
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Gold divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-[#c9a84c]/30 to-transparent" />

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-[#3a4060] text-center md:text-left leading-relaxed">
            © {new Date().getFullYear()} Sterling &amp; Associates, PLLC. All rights reserved.
            Attorney advertising. Prior results do not guarantee a similar outcome.
          </p>
          <div className="flex items-center gap-6">
            {["Privacy Policy", "Terms of Use", "Disclaimer"].map((item) => (
              <a
                key={item}
                href="#"
                className="font-body text-xs text-[#3a4060] hover:text-[#c9a84c] transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
