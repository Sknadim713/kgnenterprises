"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Zap,
  SunMedium,
  Volume2,
  Activity,
  Tv2,
  MessageCircle,
  Phone,
  ChevronDown,
} from "lucide-react";
import { biz } from "../lib/config";
import { FadeIn3D } from "./MotionPrimitives";

const FAULTS = [
  {
    id: "no-power",
    label: "Not Turning On / Red Light Blinking",
    shortHint: "No boot or blinking standby LED",
    icon: Zap,
    cause: "Power supply board surge, blown regulator IC, or standby capacitor fault.",
    fix: "Board-level repair or tested power board replacement — usually completed same day.",
    visit: "Home visit or workshop",
  },
  {
    id: "no-picture",
    label: "Sound OK, Screen Black",
    shortHint: "Audio plays with dark display",
    icon: SunMedium,
    cause: "Failed LED backlight strips or LED driver circuit inside the panel.",
    fix: "Full matched LED backlight strip set replacement with brightness calibration.",
    visit: "Workshop bench recommended",
  },
  {
    id: "lines",
    label: "Vertical Lines / Double Image",
    shortHint: "Bars, distortion, or ghosting",
    icon: Tv2,
    cause: "T-Con board fault, oxidized LVDS/FFC ribbon cable, or COF panel bond issue.",
    fix: "T-Con servicing/replacement and precision panel signal diagnostics.",
    visit: "Inspection at shop or home",
  },
  {
    id: "half-dim",
    label: "Half Screen Dark or Flickering",
    shortHint: "Uneven dim zone or flicker",
    icon: Activity,
    cause: "Partial LED strip burnout or unstable backlight inverter output.",
    fix: "Replace affected backlight zone and verify thermal dissipation.",
    visit: "Workshop bench recommended",
  },
  {
    id: "audio-hdmi",
    label: "No Sound / HDMI & Wi-Fi Fault",
    shortHint: "Ports, audio, or Smart OS issue",
    icon: Volume2,
    cause: "Mainboard processor heat stress, port damage, or speaker driver issue.",
    fix: "Mainboard repair, HDMI port rework, or exact-match board replacement.",
    visit: "Home visit or workshop",
  },
];

function FaultDetails({ fault, showTitle = true }) {
  const waHref = `https://wa.me/${biz.whatsapp}?text=${encodeURIComponent(
    `Hello KGN Enterprises, my TV has this issue: ${fault.label}. Please share inspection details.`
  )}`;

  return (
    <>
      <div className="diag-chip">{fault.visit}</div>
      {showTitle && <h3>{fault.label}</h3>}
      <div className="diag-block">
        <strong>Likely Cause</strong>
        <p>{fault.cause}</p>
      </div>
      <div className="diag-block">
        <strong>Our Fix</strong>
        <p>{fault.fix}</p>
      </div>
      <div className="diag-actions">
        <a className="btn wa" href={waHref} target="_blank" rel="noopener noreferrer">
          <MessageCircle size={17} /> Book Check on WhatsApp
        </a>
        <a className="btn ghost" href={`tel:+91${biz.phone1}`}>
          <Phone size={16} /> Call {biz.phone1}
        </a>
      </div>
    </>
  );
}

export default function FaultDiagnostics() {
  const [selectedId, setSelectedId] = useState(FAULTS[0].id);
  const selected = FAULTS.find((f) => f.id === selectedId) || FAULTS[0];

  return (
    <section id="diagnostics" className="diag-section">
      <div className="section-shell">
        <FadeIn3D>
          <span className="eyebrow">Quick Fault Checker</span>
          <h2>What&rsquo;s Happening With Your TV?</h2>
          <p className="section-sub">
            Tap your TV&rsquo;s symptom below to see the likely cause, repair plan, and instant WhatsApp booking.
          </p>
        </FadeIn3D>

        <div className="diag-grid">
          <div className="diag-list" role="tablist" aria-label="TV fault symptoms">
            {FAULTS.map((f) => {
              const Icon = f.icon;
              const isActive = f.id === selectedId;
              return (
                <div key={f.id} className={`diag-item-card ${isActive ? "active" : ""}`}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-expanded={isActive}
                    className={`diag-item ${isActive ? "active" : ""}`}
                    onClick={() => setSelectedId(f.id)}
                  >
                    <span className="diag-icon-badge">
                      <Icon size={18} />
                    </span>
                    <span className="diag-item-text">
                      <strong>{f.label}</strong>
                      <small>{f.shortHint}</small>
                    </span>
                    <ChevronDown
                      size={18}
                      className={`diag-chevron ${isActive ? "open" : ""}`}
                      aria-hidden="true"
                    />
                  </button>

                  {/* Inline mobile accordion detail directly under tapped item */}
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        className="diag-mobile-body"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <div className="diag-mobile-inner">
                          <FaultDetails fault={f} showTitle={false} />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Desktop side-by-side 3D detail panel */}
          <div className="diag-panel-wrap">
            <AnimatePresence mode="wait">
              <motion.div
                key={selected.id}
                className="diag-panel"
                initial={{ opacity: 0, rotateX: -10, y: 10 }}
                animate={{ opacity: 1, rotateX: 0, y: 0 }}
                exit={{ opacity: 0, rotateX: 10, y: -10 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformPerspective: 900 }}
              >
                <FaultDetails fault={selected} showTitle />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
