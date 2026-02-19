"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    chargeType: "",
    message: "",
    urgency: "standard",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="contact" className="py-28 bg-[#060b16] relative overflow-hidden">
      {/* Background image tint */}
      <div className="absolute inset-0 z-0 opacity-10">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1436891620584-47fd0e565afb?w=1920&q=60')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-[#060b16]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="font-body text-xs tracking-[0.4em] text-[#c9a84c] uppercase mb-4 block">
              Reach Out
            </span>
            <h2 className="font-display font-light text-5xl md:text-6xl text-[#e8e4da] mb-6 leading-tight">
              Your Defense
              <br />
              <em className="italic">Starts Now</em>
            </h2>
            <div className="w-16 h-0.5 bg-gradient-to-r from-[#c9a84c] to-[#d4b86a] mb-8" />

            <p className="font-body text-[#a8a49a] text-lg leading-relaxed mb-10">
              Every hour that passes after an arrest or investigation is critical. The
              sooner you speak with a Sterling attorney, the better we can protect your
              rights, preserve evidence, and build your defense.
            </p>

            {/* Contact details */}
            <div className="space-y-6">
              {[
                {
                  icon: (
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  ),
                  label: "24/7 Emergency Line",
                  value: "(212) 555-0193",
                },
                {
                  icon: (
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  ),
                  label: "Confidential Email",
                  value: "defense@sterling-law.com",
                },
                {
                  icon: (
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  ),
                  label: "Office Address",
                  value: "1221 Avenue of the Americas, 44th Floor\nNew York, NY 10020",
                },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-5">
                  <div className="flex-shrink-0 w-10 h-10 border border-[#c9a84c]/30 flex items-center justify-center text-[#c9a84c]">
                    {item.icon}
                  </div>
                  <div>
                    <p className="font-body text-xs tracking-widest text-[#6b6860] uppercase mb-1">
                      {item.label}
                    </p>
                    <p className="font-body text-[#e8e4da] whitespace-pre-line">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Confidentiality note */}
            <div className="mt-10 p-5 border border-[#c9a84c]/20 bg-[#c9a84c]/5">
              <div className="flex items-center gap-3 mb-2">
                <svg className="w-4 h-4 text-[#c9a84c]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                </svg>
                <span className="font-body text-xs font-bold tracking-widest text-[#c9a84c] uppercase">
                  100% Confidential
                </span>
              </div>
              <p className="font-body text-xs text-[#6b6860] leading-relaxed">
                All communications are protected by attorney-client privilege from the
                moment you reach out. Your information will never be shared.
              </p>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-[#0f1729] border border-[#c9a84c]/30 p-12 text-center"
              >
                <div className="w-16 h-16 border-2 border-[#c9a84c] flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-[#c9a84c]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-display text-3xl text-[#e8e4da] mb-4">
                  Message Received
                </h3>
                <p className="font-body text-[#a8a49a] leading-relaxed">
                  A Sterling attorney will contact you within 1 hour during business
                  hours, or first thing in the morning if after hours. For emergencies,
                  call our 24/7 line directly.
                </p>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-[#0f1729] border border-[#1a2440] p-8 md:p-10 space-y-6"
              >
                <div>
                  <h3 className="font-display text-2xl text-[#e8e4da] mb-1">
                    Request Your Free Consultation
                  </h3>
                  <p className="font-body text-sm text-[#6b6860]">
                    No obligation. Completely confidential.
                  </p>
                </div>

                <div className="h-px bg-gradient-to-r from-[#c9a84c] to-transparent" />

                {/* Name + Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-body text-xs tracking-widest text-[#6b6860] uppercase block mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Smith"
                      className="w-full bg-[#060b16] border border-[#1a2440] text-[#e8e4da] font-body text-sm px-4 py-3 placeholder:text-[#3a4060] transition-all duration-200"
                    />
                  </div>
                  <div>
                    <label className="font-body text-xs tracking-widest text-[#6b6860] uppercase block mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="(212) 555-0000"
                      className="w-full bg-[#060b16] border border-[#1a2440] text-[#e8e4da] font-body text-sm px-4 py-3 placeholder:text-[#3a4060] transition-all duration-200"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="font-body text-xs tracking-widest text-[#6b6860] uppercase block mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className="w-full bg-[#060b16] border border-[#1a2440] text-[#e8e4da] font-body text-sm px-4 py-3 placeholder:text-[#3a4060] transition-all duration-200"
                  />
                </div>

                {/* Charge type */}
                <div>
                  <label className="font-body text-xs tracking-widest text-[#6b6860] uppercase block mb-2">
                    Nature of Charge
                  </label>
                  <select
                    name="chargeType"
                    value={formData.chargeType}
                    onChange={handleChange}
                    className="w-full bg-[#060b16] border border-[#1a2440] text-[#e8e4da] font-body text-sm px-4 py-3 transition-all duration-200 appearance-none"
                  >
                    <option value="">Select charge type...</option>
                    <option>Federal Criminal</option>
                    <option>White Collar / Fraud</option>
                    <option>Violent Crime</option>
                    <option>Drug Offense</option>
                    <option>DUI / DWI</option>
                    <option>Cybercrime</option>
                    <option>Asset Forfeiture</option>
                    <option>Appeals</option>
                    <option>Other</option>
                  </select>
                </div>

                {/* Urgency */}
                <div>
                  <label className="font-body text-xs tracking-widest text-[#6b6860] uppercase block mb-3">
                    Urgency Level
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { value: "standard", label: "Standard" },
                      { value: "urgent", label: "Urgent" },
                      { value: "emergency", label: "Emergency" },
                    ].map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setFormData((prev) => ({ ...prev, urgency: opt.value }))}
                        className={`px-3 py-2.5 border text-xs font-body font-semibold tracking-widest uppercase transition-all duration-200 ${
                          formData.urgency === opt.value
                            ? "border-[#c9a84c] bg-[#c9a84c]/10 text-[#c9a84c]"
                            : "border-[#1a2440] text-[#6b6860] hover:border-[#c9a84c]/30"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="font-body text-xs tracking-widest text-[#6b6860] uppercase block mb-2">
                    Brief Description *
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Briefly describe your situation. All communications are confidential."
                    className="w-full bg-[#060b16] border border-[#1a2440] text-[#e8e4da] font-body text-sm px-4 py-3 placeholder:text-[#3a4060] resize-none transition-all duration-200"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full py-4 bg-[#c9a84c] text-[#060b16] font-body font-bold text-sm tracking-widest uppercase hover:bg-[#d4b86a] transition-colors duration-300 group flex items-center justify-center gap-3"
                >
                  Request Free Consultation
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </button>

                <p className="font-body text-[10px] text-[#3a4060] text-center leading-relaxed">
                  By submitting this form, you agree that we may contact you regarding
                  your inquiry. No attorney-client relationship is formed until a
                  formal engagement letter is signed.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
