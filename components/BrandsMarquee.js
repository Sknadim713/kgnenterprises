"use client";
import { motion } from "framer-motion";
import { ShieldCheck, Clock, MapPin, Wrench } from "lucide-react";

const BRANDS = [
  "Sony Bravia",
  "Samsung",
  "LG",
  "Mi / Xiaomi",
  "OnePlus TV",
  "TCL",
  "Vu",
  "Panasonic",
  "Philips",
  "Hisense",
  "Toshiba",
  "Realme",
];

const HIGHLIGHTS = [
  { icon: Clock, title: "Same-Day Check", text: "Fast diagnosis at shop or home" },
  { icon: ShieldCheck, title: "Tested Parts", text: "Genuine boards & LED strips" },
  { icon: MapPin, title: "Pune Doorstep", text: "Kharadi, Chandan Nagar & nearby" },
  { icon: Wrench, title: "All TV Sizes", text: "24\" to 75\" LED, LCD & 4K Smart" },
];

export default function BrandsMarquee() {
  return (
    <section className="trust-strip" aria-label="Supported TV brands and service highlights">
      <div className="section-shell">
        <div className="highlights-grid">
          {HIGHLIGHTS.map((h, i) => {
            const Icon = h.icon;
            return (
              <motion.div
                key={h.title}
                className="highlight-card"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                whileHover={{ y: -4 }}
              >
                <div className="highlight-icon">
                  <Icon size={20} />
                </div>
                <div>
                  <strong>{h.title}</strong>
                  <span>{h.text}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="marquee-wrap" aria-label="Brands we service">
        <div className="marquee-track">
          {[...BRANDS, ...BRANDS].map((b, idx) => (
            <span key={`${b}-${idx}`} className="brand-pill">
              {b}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
