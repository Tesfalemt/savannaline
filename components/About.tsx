"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Heart, Users, Radio, TrendingUp } from "lucide-react";

const values = [
  {
    icon: Heart,
    title: "Community First",
    description: "Built to serve communities underserved by existing telecom infrastructure.",
  },
  {
    icon: Users,
    title: "Family Connections",
    description: "Helping families separated by distance stay close through reliable calls.",
  },
  {
    icon: Radio,
    title: "Innovation",
    description: "Pioneering VoIP-to-GSM bridging technology tailored for African networks.",
  },
  {
    icon: TrendingUp,
    title: "Economic Impact",
    description: "Enabling business communication that drives economic growth across the continent.",
  },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="py-24 lg:py-32 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Visual column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            {/* Main image card */}
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3] bg-gradient-to-br from-[#0A3D2E] via-[#0F5132] to-[#145C3A] shadow-2xl shadow-[#0A3D2E]/30">
              {/* Dot grid inside */}
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    "radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)",
                  backgroundSize: "24px 24px",
                }}
              />
              {/* Amber glow */}
              <div className="absolute bottom-0 left-0 w-2/3 h-2/3 bg-amber-500/10 blur-3xl rounded-full" />

              {/* Africa map silhouette */}
              <div className="absolute inset-0 flex items-center justify-center opacity-15">
                <svg
                  viewBox="0 0 300 360"
                  className="w-48 h-48 sm:w-64 sm:h-64"
                  fill="white"
                >
                  <path d="M108 18 C120 12 144 11 162 18 C186 27 204 36 216 54 C231 75 234 93 237 111 C241 132 239 150 243 168 C248 189 252 204 249 225 C245 249 237 267 225 282 C210 300 192 312 177 321 C159 331 141 335 129 329 C114 322 105 309 96 297 C84 282 78 267 75 249 C71 228 73 210 71 189 C68 165 63 149 65 126 C67 101 75 81 81 60 C89 36 97 24 108 18Z" />
                  <path d="M246 186 C251 183 257 185 259 192 C262 201 259 216 255 225 C251 234 245 237 241 231 C238 223 239 210 241 201 C244 192 244 189 246 186Z" />
                </svg>
              </div>

              {/* Content overlaid */}
              <div className="relative z-10 p-8 sm:p-10 h-full flex flex-col justify-end">
                <blockquote className="text-white/90 text-lg sm:text-xl font-medium leading-relaxed italic">
                  &ldquo;We believe every voice deserves to be heard, no matter
                  where in Africa it comes from.&rdquo;
                </blockquote>
                <div className="mt-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-amber-500/30 border border-amber-500/50 flex items-center justify-center">
                    <Heart size={16} className="text-amber-400" />
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm">Savannaline Team</div>
                    <div className="text-white/50 text-xs">Kampala, Uganda</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating stats card */}
            <div className="absolute -bottom-6 -right-4 sm:-right-8 bg-white rounded-2xl shadow-xl border border-gray-100 p-5 w-44">
              <div className="text-3xl font-black text-[#0F5132]">50+</div>
              <div className="text-sm font-semibold text-[#1A1A1A] mt-0.5">Countries</div>
              <div className="text-xs text-[#888] mt-1">across Africa &amp; beyond</div>
              <div className="mt-3 flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className="h-1.5 rounded-full bg-[#0F5132]" style={{ width: `${[40, 65, 85, 55, 70][i]}%` }} />
                ))}
              </div>
            </div>
          </motion.div>

          {/* Text column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#0F5132]/10 text-[#0F5132] text-sm font-semibold tracking-wide uppercase mb-6">
              Our Mission
            </span>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-[#1A1A1A] tracking-tight mb-6 leading-tight">
              Bridging Africa&apos;s Communication Divide
            </h2>
            <p className="text-[#555] text-lg leading-relaxed mb-6">
              Hundreds of millions of people across Africa live in areas where
              internet connectivity is limited or nonexistent — yet they are on
              traditional mobile networks. Savannaline was founded to solve
              exactly this problem.
            </p>
            <p className="text-[#555] text-base leading-relaxed mb-10">
              We built a bridge between the digital world and Africa&apos;s
              existing phone infrastructure. Whether you&apos;re calling a
              grandmother in a rural village, coordinating with a remote team, or
              staying connected with loved ones abroad — Savannaline makes it
              simple, affordable, and reliable.
            </p>

            {/* Values grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {values.map((value, idx) => {
                const Icon = value.icon;
                return (
                  <motion.div
                    key={value.title}
                    initial={{ opacity: 0, y: 16 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: idx * 0.08 + 0.4 }}
                    className="flex gap-3.5"
                  >
                    <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-[#0F5132]/10 flex items-center justify-center">
                      <Icon size={18} className="text-[#0F5132]" strokeWidth={2} />
                    </div>
                    <div>
                      <div className="font-semibold text-[#1A1A1A] text-sm mb-1">{value.title}</div>
                      <div className="text-[#777] text-xs leading-relaxed">{value.description}</div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
