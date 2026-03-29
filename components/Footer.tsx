"use client";

import { Phone, Mail, MapPin } from "lucide-react";

function XIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.912-5.622Zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function LinkedinIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function FacebookIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const services = [
  "Rural Coverage Calls",
  "International VoIP",
  "Business Calling",
  "API Integration",
  "Enterprise Plans",
];

export default function Footer() {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-[#071f17] text-white">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-1 sm:col-span-2">
            {/* Logo */}
            <div className="flex items-center gap-2.5 mb-5">
              <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-amber-500">
                <Phone className="text-[#0A3D2E] w-4 h-4" strokeWidth={2.5} />
              </div>
              <span className="text-white font-bold text-xl tracking-tight">
                Savanna<span className="text-amber-400">line</span>
              </span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed mb-6 max-w-xs">
              Reliable Call Services for Africa and Beyond. Bridging internet
              calls with rural phone networks to connect everyone, everywhere.
            </p>
            {/* Social links */}
            <div className="flex gap-3">
              {(
                [
                  { label: "X / Twitter", href: "#", icon: "x" },
                  { label: "LinkedIn", href: "#", icon: "linkedin" },
                  { label: "Facebook", href: "#", icon: "facebook" },
                ] as const
              ).map(({ label, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white/8 hover:bg-amber-500/20 border border-white/10 hover:border-amber-500/30 flex items-center justify-center transition-all duration-200 text-white/60 hover:text-amber-400"
                >
                  {icon === "x" && <XIcon size={16} />}
                  {icon === "linkedin" && <LinkedinIcon size={16} />}
                  {icon === "facebook" && <FacebookIcon size={16} />}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-white/50 hover:text-amber-400 text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-5">
              Services
            </h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-white/50 text-sm">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-5">
              Contact
            </h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:+256748187397"
                  className="flex items-start gap-3 group"
                >
                  <Phone size={16} className="text-amber-400 mt-0.5 flex-shrink-0" />
                  <span className="text-white/60 text-sm group-hover:text-amber-400 transition-colors">
                    +256 748 187 397
                  </span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@savannaline.org"
                  className="flex items-start gap-3 group"
                >
                  <Mail size={16} className="text-amber-400 mt-0.5 flex-shrink-0" />
                  <span className="text-white/60 text-sm group-hover:text-amber-400 transition-colors">
                    info@savannaline.org
                  </span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3">
                  <MapPin size={16} className="text-amber-400 mt-0.5 flex-shrink-0" />
                  <span className="text-white/60 text-sm">
                    Kampala, Uganda
                  </span>
                </div>
              </li>
              <li>
                <a
                  href="https://savannaline.org"
                  className="flex items-start gap-3 group"
                >
                  <span className="text-amber-400 text-sm flex-shrink-0 mt-0.5">🌐</span>
                  <span className="text-white/60 text-sm group-hover:text-amber-400 transition-colors">
                    savannaline.org
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/35 text-sm text-center sm:text-left">
            &copy; {new Date().getFullYear()} Savannaline. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <a href="#" className="text-white/35 hover:text-white/60 text-xs transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-white/35 hover:text-white/60 text-xs transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-white/35 hover:text-white/60 text-xs transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
