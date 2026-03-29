"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Mic2, DollarSign, Bolt } from "lucide-react";

const features = [
  {
    icon: MapPin,
    title: "Rural Coverage",
    description:
      "Reach phones in areas with no internet or data connectivity. Our GSM bridging technology connects to traditional phone networks, ensuring no corner of Africa is out of reach.",
    tag: "Wide Reach",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    border: "hover:border-emerald-200",
  },
  {
    icon: Mic2,
    title: "Crystal Clear Voice",
    description:
      "HD voice quality via advanced VoIP codecs ensures every conversation is sharp, natural, and free from distortion — even on long-distance international calls.",
    tag: "HD Audio",
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "hover:border-blue-200",
  },
  {
    icon: DollarSign,
    title: "Affordable Rates",
    description:
      "Cost-effective international calling to Africa without the premium. Competitive per-minute rates designed for families, businesses, and NGOs who communicate frequently.",
    tag: "Great Value",
    color: "text-amber-600",
    bg: "bg-amber-50",
    border: "hover:border-amber-200",
  },
  {
    icon: Bolt,
    title: "Instant Connection",
    description:
      "Ultra-low latency and intelligent routing mean calls connect in seconds. Our redundant network infrastructure delivers 99.9% uptime you can depend on.",
    tag: "Reliable",
    color: "text-purple-600",
    bg: "bg-purple-50",
    border: "hover:border-purple-200",
  },
];

export default function Features() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="services" className="py-24 lg:py-32 bg-[#FAFAF8]" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#0F5132]/10 text-[#0F5132] text-sm font-semibold tracking-wide uppercase mb-5">
            Our Services
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-[#1A1A1A] tracking-tight mb-5">
            Built for Africa&apos;s Reality
          </h2>
          <p className="text-[#555] text-lg leading-relaxed">
            Every feature is designed with Africa&apos;s diverse communication landscape in mind —
            from bustling cities to remote villages.
          </p>
        </motion.div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 28 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.6,
                  ease: [0.22, 1, 0.36, 1],
                  delay: idx * 0.1 + 0.15,
                }}
                className={`feature-card group relative p-7 bg-white rounded-2xl border-2 border-gray-100 ${feature.border}`}
              >
                {/* Tag */}
                <span className={`inline-block text-xs font-bold uppercase tracking-wider ${feature.color} mb-5`}>
                  {feature.tag}
                </span>

                {/* Icon */}
                <div className={`w-12 h-12 rounded-xl ${feature.bg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon size={22} className={feature.color} strokeWidth={2} />
                </div>

                <h3 className="text-lg font-bold text-[#1A1A1A] mb-3">{feature.title}</h3>
                <p className="text-[#666] text-sm leading-relaxed">{feature.description}</p>

                {/* Bottom accent line */}
                <div className={`absolute bottom-0 left-7 right-7 h-0.5 rounded-full ${feature.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
              </motion.div>
            );
          })}
        </div>

        {/* Bottom band */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 rounded-2xl bg-gradient-to-r from-[#0A3D2E] to-[#0F5132] p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6"
        >
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
              Need a custom solution for your business?
            </h3>
            <p className="text-white/60 text-sm">
              Enterprise plans with bulk calling, API access, and dedicated support.
            </p>
          </div>
          <button
            onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
            className="btn-amber flex-shrink-0 px-7 py-3 bg-amber-500 hover:bg-amber-400 text-[#0A3D2E] font-bold rounded-xl transition-colors text-sm whitespace-nowrap"
          >
            Talk to Sales
          </button>
        </motion.div>
      </div>
    </section>
  );
}
