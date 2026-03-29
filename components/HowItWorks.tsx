"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Wifi, Zap, PhoneCall, ArrowRight } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Wifi,
    title: "You Connect Online",
    description:
      "Open the Savannaline app or dial from any internet-connected device — smartphone, laptop, or desktop. All you need is a stable internet connection anywhere in the world.",
    color: "bg-blue-500/15 text-blue-400 border-blue-500/25",
    iconBg: "bg-blue-500/20",
  },
  {
    number: "02",
    icon: Zap,
    title: "We Bridge the Gap",
    description:
      "Savannaline's intelligent network instantly converts your VoIP call into a GSM signal, routing it through our robust African telecom infrastructure with minimal latency.",
    color: "bg-amber-500/15 text-amber-400 border-amber-500/25",
    iconBg: "bg-amber-500/20",
    highlight: true,
  },
  {
    number: "03",
    icon: PhoneCall,
    title: "They Receive the Call",
    description:
      "The recipient's phone rings just like any regular call — on any mobile or landline network, in any village, town, or city across Africa. No app needed on their end.",
    color: "bg-emerald-500/15 text-emerald-400 border-emerald-500/25",
    iconBg: "bg-emerald-500/20",
  },
];

export default function HowItWorks() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="how-it-works" className="py-24 lg:py-32 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-20"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#0F5132]/10 text-[#0F5132] text-sm font-semibold tracking-wide uppercase mb-5">
            Simple Process
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-[#1A1A1A] tracking-tight mb-5">
            How It Works
          </h2>
          <p className="text-[#555] text-lg leading-relaxed">
            Three simple steps — from your internet connection to any phone in Africa.
            No technical setup required.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connector line (desktop) */}
          <div className="hidden lg:block absolute top-20 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#0F5132]/20 to-transparent mx-[16.66%]" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-6">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 32 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    duration: 0.65,
                    ease: [0.22, 1, 0.36, 1],
                    delay: idx * 0.15 + 0.15,
                  }}
                  className="relative"
                >
                  {/* Arrow between steps (desktop) */}
                  {idx < steps.length - 1 && (
                    <div className="hidden lg:flex absolute -right-3 top-16 z-10 items-center justify-center w-6 h-6 rounded-full bg-white shadow-md border border-gray-100">
                      <ArrowRight size={12} className="text-[#0F5132]" />
                    </div>
                  )}

                  <div
                    className={`relative h-full rounded-2xl p-8 border-2 bg-white transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
                      step.highlight
                        ? "border-[#0F5132] shadow-lg shadow-[#0F5132]/10"
                        : "border-gray-100 hover:border-[#0F5132]/30"
                    }`}
                  >
                    {step.highlight && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-[#0F5132] text-white text-xs font-bold rounded-full uppercase tracking-wider">
                        Core Step
                      </div>
                    )}

                    {/* Number badge */}
                    <div className="flex items-start justify-between mb-6">
                      <div
                        className={`flex items-center justify-center w-14 h-14 rounded-2xl border ${step.color}`}
                      >
                        <Icon size={26} strokeWidth={1.8} />
                      </div>
                      <span className="text-5xl font-black text-gray-100 select-none leading-none">
                        {step.number}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-[#1A1A1A] mb-3">
                      {step.title}
                    </h3>
                    <p className="text-[#666] leading-relaxed text-[15px]">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-16"
        >
          <button
            onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
            className="btn-amber inline-flex items-center gap-2 px-7 py-3.5 bg-[#0F5132] hover:bg-[#145C3A] text-white font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-[#0F5132]/20"
          >
            Start Calling Now
            <ArrowRight size={16} />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
