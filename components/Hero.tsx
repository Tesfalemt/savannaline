"use client";

import { motion, type Variants } from "framer-motion";
import { Phone, ArrowRight, ChevronDown } from "lucide-react";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" as const, delay },
  }),
};

export default function Hero() {
  const scrollToHowItWorks = () => {
    document.querySelector("#how-it-works")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="hero-bg min-h-screen flex flex-col">
      {/* Dot grid overlay */}
      <div className="absolute inset-0 dot-grid opacity-40 pointer-events-none" />

      {/* Africa continent SVG silhouette — decorative */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[45%] max-w-[620px] opacity-[0.055] pointer-events-none hidden lg:block">
        <svg viewBox="0 0 500 600" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M180 30 C200 20 240 18 270 30 C310 45 340 60 360 90 C385 125 390 155 395 185 C402 220 398 250 405 280 C414 315 420 340 415 375 C408 415 395 445 375 470 C350 500 320 520 295 535 C265 552 235 558 215 548 C190 536 175 515 160 495 C140 470 130 445 125 415 C118 380 122 350 118 315 C113 275 105 248 108 210 C112 168 125 135 135 100 C148 60 162 40 180 30Z"
            fill="white"
          />
          {/* Madagascar */}
          <path
            d="M410 310 C418 305 428 308 432 320 C436 335 432 360 425 375 C418 390 408 395 402 385 C396 372 398 350 402 335 C406 320 406 315 410 310Z"
            fill="white"
          />
        </svg>
      </div>

      {/* Amber glow orbs */}
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-amber-500/5 blur-3xl pointer-events-none" />
      <div className="absolute top-20 right-20 w-64 h-64 rounded-full bg-emerald-400/5 blur-3xl pointer-events-none" />

      {/* Main content */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Text column */}
            <div>
              {/* Badge */}
              <motion.div
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={0}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/15 border border-amber-500/30 mb-8"
              >
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                <span className="text-amber-400 text-sm font-semibold tracking-wide uppercase">
                  VoIP &amp; GSM Bridge Service
                </span>
              </motion.div>

              {/* Headline */}
              <motion.h1
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={0.1}
                className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-[1.06] tracking-tight mb-6"
              >
                Connect Anyone,{" "}
                <span className="gradient-text">Anywhere</span>{" "}
                in Africa
              </motion.h1>

              {/* Subheadline */}
              <motion.p
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={0.2}
                className="text-white/65 text-lg sm:text-xl leading-relaxed max-w-xl mb-10"
              >
                Bridge the gap between internet calls and rural phone networks.
                Savannaline delivers crystal-clear voice calls to even the most
                remote corners of Africa — no internet required on the other end.
              </motion.p>

              {/* CTAs */}
              <motion.div
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={0.3}
                className="flex flex-col sm:flex-row gap-4"
              >
                <button
                  onClick={scrollToContact}
                  className="btn-amber inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-amber-500 hover:bg-amber-400 text-[#0A3D2E] font-bold text-base rounded-xl transition-colors duration-200 shadow-lg shadow-amber-500/25"
                >
                  <Phone size={18} />
                  Start Calling
                  <ArrowRight size={16} className="ml-0.5" />
                </button>
                <button
                  onClick={scrollToHowItWorks}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white/8 hover:bg-white/14 border border-white/20 hover:border-white/35 text-white font-semibold text-base rounded-xl transition-all duration-200"
                >
                  Learn How It Works
                </button>
              </motion.div>

              {/* Trust indicators */}
              <motion.div
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={0.45}
                className="flex items-center gap-6 mt-12 pt-8 border-t border-white/10"
              >
                {[
                  { value: "50+", label: "Countries" },
                  { value: "99.9%", label: "Uptime" },
                  { value: "HD", label: "Voice Quality" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="text-2xl font-extrabold text-amber-400">{stat.value}</div>
                    <div className="text-xs text-white/50 mt-0.5 font-medium">{stat.label}</div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Phone / signal graphic */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
              className="flex items-center justify-center"
            >
              <div className="relative flex items-center justify-center">
                {/* Outer signal rings */}
                <div className="signal-ring absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full border border-amber-500/20" />
                <div className="signal-ring-2 absolute w-48 h-48 sm:w-64 sm:h-64 rounded-full border border-amber-500/30" />
                <div className="signal-ring-3 absolute w-36 h-36 sm:w-48 sm:h-48 rounded-full border border-amber-500/40" />

                {/* Center phone card */}
                <div className="animate-float relative z-10 flex flex-col items-center justify-center w-40 h-40 sm:w-52 sm:h-52 rounded-3xl bg-gradient-to-br from-white/14 to-white/5 border border-white/20 shadow-2xl backdrop-blur-sm">
                  {/* Connection indicators */}
                  <div className="absolute -top-3 -right-3 flex flex-col gap-1.5">
                    {[0, 1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className="w-1.5 rounded-full bg-amber-400"
                        style={{
                          height: `${(i + 1) * 5 + 4}px`,
                          opacity: i < 3 ? 1 : 0.3,
                        }}
                      />
                    ))}
                  </div>

                  <div className="p-4 bg-amber-500/20 rounded-2xl mb-3">
                    <Phone className="text-amber-400 w-10 h-10 sm:w-12 sm:h-12" strokeWidth={1.8} />
                  </div>
                  <div className="text-center">
                    <div className="text-white font-bold text-sm">Connected</div>
                    <div className="text-white/50 text-xs mt-0.5">HD Voice Active</div>
                  </div>

                  {/* Status dot */}
                  <div className="absolute bottom-4 flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-emerald-400 text-xs font-medium">Live</span>
                  </div>
                </div>

                {/* Floating location pills */}
                <div className="absolute -left-8 top-10 px-3 py-1.5 bg-[#0A3D2E]/90 border border-white/15 rounded-full text-white text-xs font-medium shadow-xl backdrop-blur-sm">
                  Kampala, Uganda
                </div>
                <div className="absolute -right-6 bottom-12 px-3 py-1.5 bg-[#0A3D2E]/90 border border-white/15 rounded-full text-white text-xs font-medium shadow-xl backdrop-blur-sm">
                  Rural Kenya
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="relative z-10 flex justify-center pb-8">
        <button
          onClick={scrollToHowItWorks}
          className="flex flex-col items-center gap-1.5 text-white/40 hover:text-white/70 transition-colors group"
          aria-label="Scroll down"
        >
          <span className="text-xs font-medium uppercase tracking-widest">Scroll</span>
          <ChevronDown size={18} className="group-hover:translate-y-1 transition-transform" />
        </button>
      </div>
    </section>
  );
}
