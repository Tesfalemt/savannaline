"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Globe, Shield, Headphones, Clock } from "lucide-react";

const stats = [
  {
    icon: Globe,
    value: "50+",
    label: "Countries Connected",
    desc: "Pan-African & global reach",
  },
  {
    icon: Shield,
    value: "99.9%",
    label: "Network Uptime",
    desc: "Reliable, always-on service",
  },
  {
    icon: Headphones,
    value: "HD",
    label: "Voice Quality",
    desc: "Crystal-clear audio on every call",
  },
  {
    icon: Clock,
    value: "24/7",
    label: "Support",
    desc: "Round-the-clock assistance",
  },
];

export default function Stats() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section ref={ref} className="stats-bg py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: idx * 0.1 + 0.1 }}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-12 h-12 rounded-xl bg-white/8 border border-white/12 flex items-center justify-center mb-4 group-hover:bg-amber-500/20 group-hover:border-amber-500/30 transition-all duration-300">
                  <Icon size={22} className="text-amber-400" strokeWidth={1.8} />
                </div>
                <div className="text-4xl sm:text-5xl font-extrabold text-white mb-1.5 tracking-tight">
                  {stat.value}
                </div>
                <div className="text-amber-400 font-semibold text-sm mb-1">{stat.label}</div>
                <div className="text-white/45 text-xs">{stat.desc}</div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
