"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Phone, Mail, MapPin, Send, CheckCircle } from "lucide-react";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mailto fallback
    const subject = encodeURIComponent(`Contact from ${form.name} via Savannaline website`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    );
    window.open(`mailto:info@savannaline.org?subject=${subject}&body=${body}`);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 lg:py-32 bg-[#FAFAF8]" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#0F5132]/10 text-[#0F5132] text-sm font-semibold tracking-wide uppercase mb-5">
            Get In Touch
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-[#1A1A1A] tracking-tight mb-5">
            Ready to Connect?
          </h2>
          <p className="text-[#555] text-lg leading-relaxed">
            Get in touch today and start making calls across Africa.
            Our team is here to help you every step of the way.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10 lg:gap-12">
          {/* Contact info column */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Phone CTA card */}
            <div className="rounded-2xl bg-gradient-to-br from-[#0A3D2E] to-[#0F5132] p-7 text-white shadow-xl shadow-[#0A3D2E]/20">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-12 h-12 rounded-xl bg-amber-500/20 flex items-center justify-center">
                  <Phone size={22} className="text-amber-400" />
                </div>
                <div>
                  <div className="font-semibold text-sm text-white/70">Call Us Directly</div>
                  <div className="text-xs text-white/45">Available 24/7</div>
                </div>
              </div>
              <a
                href="tel:+256748187397"
                className="block text-2xl sm:text-3xl font-extrabold text-amber-400 hover:text-amber-300 transition-colors tracking-tight"
              >
                +256 748 187 397
              </a>
              <p className="text-white/55 text-sm mt-2">
                Call or WhatsApp us for instant support
              </p>
            </div>

            {/* Contact details */}
            <div className="space-y-4">
              {[
                {
                  icon: Mail,
                  label: "Email",
                  value: "info@savannaline.org",
                  href: "mailto:info@savannaline.org",
                },
                {
                  icon: MapPin,
                  label: "Headquarters",
                  value: "Kampala, Uganda",
                  href: null,
                },
                {
                  icon: Phone,
                  label: "WhatsApp",
                  value: "+256 748 187 397",
                  href: "https://wa.me/256748187397",
                },
              ].map((item) => {
                const Icon = item.icon;
                const content = (
                  <div className="flex items-start gap-4 p-5 bg-white rounded-xl border border-gray-100 hover:border-[#0F5132]/30 hover:shadow-md transition-all duration-200 group">
                    <div className="w-10 h-10 rounded-xl bg-[#0F5132]/8 flex items-center justify-center flex-shrink-0 group-hover:bg-[#0F5132]/15 transition-colors">
                      <Icon size={18} className="text-[#0F5132]" strokeWidth={2} />
                    </div>
                    <div>
                      <div className="text-xs text-[#999] font-medium mb-0.5">{item.label}</div>
                      <div className="text-[#1A1A1A] font-semibold text-sm">{item.value}</div>
                    </div>
                  </div>
                );

                return item.href ? (
                  <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer">
                    {content}
                  </a>
                ) : (
                  <div key={item.label}>{content}</div>
                );
              })}
            </div>
          </motion.div>

          {/* Form column */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <div className="bg-white rounded-2xl border border-gray-100 shadow-lg p-8 sm:p-10">
              {submitted ? (
                <div className="flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mb-5">
                    <CheckCircle size={32} className="text-emerald-600" />
                  </div>
                  <h3 className="text-xl font-bold text-[#1A1A1A] mb-2">Message Sent!</h3>
                  <p className="text-[#666] text-sm max-w-xs leading-relaxed">
                    Thank you for reaching out. Your email client should have opened.
                    We&apos;ll get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-6 px-5 py-2.5 bg-[#0F5132] hover:bg-[#145C3A] text-white text-sm font-semibold rounded-lg transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <>
                  <h3 className="text-xl font-bold text-[#1A1A1A] mb-2">Send Us a Message</h3>
                  <p className="text-[#888] text-sm mb-8">
                    Fill out the form and we&apos;ll get back to you within one business day.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="name" className="block text-sm font-semibold text-[#333] mb-2">
                          Full Name <span className="text-red-400">*</span>
                        </label>
                        <input
                          id="name"
                          type="text"
                          required
                          placeholder="Jane Kamau"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[#0F5132] text-[#1A1A1A] text-sm placeholder:text-gray-400 transition-colors outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-semibold text-[#333] mb-2">
                          Email Address <span className="text-red-400">*</span>
                        </label>
                        <input
                          id="email"
                          type="email"
                          required
                          placeholder="jane@example.com"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[#0F5132] text-[#1A1A1A] text-sm placeholder:text-gray-400 transition-colors outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-semibold text-[#333] mb-2">
                        Message <span className="text-red-400">*</span>
                      </label>
                      <textarea
                        id="message"
                        rows={5}
                        required
                        placeholder="Tell us how we can help you connect across Africa..."
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[#0F5132] text-[#1A1A1A] text-sm placeholder:text-gray-400 transition-colors outline-none resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="btn-amber w-full flex items-center justify-center gap-2.5 py-3.5 bg-[#0F5132] hover:bg-[#145C3A] text-white font-semibold rounded-xl transition-colors text-base shadow-lg shadow-[#0F5132]/20"
                    >
                      <Send size={18} />
                      Send Message
                    </button>

                    <p className="text-center text-xs text-[#aaa]">
                      Or call us directly at{" "}
                      <a href="tel:+256748187397" className="text-[#0F5132] font-semibold hover:underline">
                        +256 748 187 397
                      </a>
                    </p>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
