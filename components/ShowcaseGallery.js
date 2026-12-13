"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Monitor, Wrench, Cpu, Home } from "lucide-react";
import { BASE_PATH, biz } from "../lib/config";
import { FadeIn3D, Tilt3DCard } from "./MotionPrimitives";

const ITEMS = [
  {
    id: "repair-lab",
    category: "Repairs",
    tag: "LED & LCD Workshop",
    title: "Panel, Backlight & Board Repair",
    desc: "Component-level testing with digital diagnostics for dead TVs, dim screens, and power faults.",
    img: `${BASE_PATH}/images/led-tv-repair.jpg`,
    icon: Wrench,
  },
  {
    id: "spare-parts",
    category: "Spare Parts",
    tag: "Original & Tested",
    title: "Mainboards, T-Con & LED Strips",
    desc: "Ready stock of tested power supply boards, T-Con boards, ribbons, and LED backlight strips.",
    img: `${BASE_PATH}/images/tv-spare-parts.jpg`,
    icon: Cpu,
  },
  {
    id: "home-visit",
    category: "Home Visits",
    tag: "Kharadi & Pune",
    title: "Doorstep Repair & Wall Mounting",
    desc: "Wall-mounted big screen? Our technician visits your home or office for on-site diagnosis.",
    img: `${BASE_PATH}/images/home-tv-install.jpg`,
    icon: Home,
  },
  {
    id: "tv-sales",
    category: "TV Sales",
    tag: "Quality Checked",
    title: "Tested LED & LCD TVs",
    desc: "Pre-inspected HD, Full HD, and 4K LED/LCD TVs checked for brightness, sound, and ports.",
    img: `${BASE_PATH}/images/tv-screen-bg.jpg`,
    icon: Monitor,
  },
];

const TABS = ["All", "Repairs", "Spare Parts", "Home Visits", "TV Sales"];

export default function ShowcaseGallery() {
  const [filter, setFilter] = useState("All");
  const visible = filter === "All" ? ITEMS : ITEMS.filter((item) => item.category === filter);

  return (
    <section id="gallery" className="gallery-band">
      <div className="section-shell">
        <FadeIn3D className="gallery-header">
          <div>
            <span className="eyebrow light">Workshop &amp; Gallery</span>
            <h2>LED, LCD TVs &amp; Genuine Parts</h2>
          </div>
          <div className="tab-row" role="tablist" aria-label="Filter gallery items">
            {TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={filter === tab}
                className={`pill-btn ${filter === tab ? "active" : ""}`}
                onClick={() => setFilter(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
        </FadeIn3D>

        <motion.div layout className="gallery-grid">
          <AnimatePresence mode="popLayout">
            {visible.map((item) => {
              const Icon = item.icon;
              const waHref = `https://wa.me/${biz.whatsapp}?text=${encodeURIComponent(
                `Hello KGN Enterprises, I am interested in: ${item.title}.`
              )}`;
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.94, y: 18 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.35 }}
                >
                  <Tilt3DCard className="gallery-card" maxTilt={7}>
                    <div className="gallery-media">
                      <img src={item.img} alt={item.title} loading="lazy" />
                      <span className="gallery-tag">
                        <Icon size={13} />
                        {item.tag}
                      </span>
                    </div>
                    <div className="gallery-body">
                      <h3>{item.title}</h3>
                      <p>{item.desc}</p>
                      <a
                        className="card-link"
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Inquire on WhatsApp <ArrowUpRight size={15} />
                      </a>
                    </div>
                  </Tilt3DCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
