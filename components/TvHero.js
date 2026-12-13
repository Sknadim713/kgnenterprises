"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Power, Tv, Wrench, Cpu, Home } from "lucide-react";
import { BASE_PATH } from "../lib/config";
import { Tilt3DCard } from "./MotionPrimitives";

const CHANNELS = [
  {
    id: "4k",
    label: "4K Display",
    badge: "CH 01 · 4K UHD LED/LCD",
    title: "KGN ENTERPRISES",
    sub: "Crystal-clear panel & backlight calibration",
    img: `${BASE_PATH}/images/tv-screen-bg.jpg`,
    icon: Tv,
  },
  {
    id: "repair",
    label: "Repair Lab",
    badge: "CH 02 · DIAGNOSTICS",
    title: "Board & Backlight Fix",
    sub: "Power supply, mainboard & T-Con testing",
    img: `${BASE_PATH}/images/led-tv-repair.jpg`,
    icon: Wrench,
  },
  {
    id: "parts",
    label: "Spare Parts",
    badge: "CH 03 · GENUINE PARTS",
    title: "Boards & LED Strips",
    sub: "Tested spare parts for all major brands",
    img: `${BASE_PATH}/images/tv-spare-parts.jpg`,
    icon: Cpu,
  },
  {
    id: "visit",
    label: "Home Visit",
    badge: "CH 04 · PUNE SERVICE",
    title: "Doorstep TV Repair",
    sub: "Wall-mount & on-site check across Pune",
    img: `${BASE_PATH}/images/home-tv-install.jpg`,
    icon: Home,
  },
];

export default function TvHero() {
  const [channelIdx, setChannelIdx] = useState(0);
  const [powered, setPowered] = useState(true);
  const active = CHANNELS[channelIdx];

  return (
    <div className="tv-stage">
      <div className="tv-ambient" aria-hidden="true" />
      <Tilt3DCard className="tv" maxTilt={10}>
        <div className={`tv-screen ${powered ? "is-on" : "is-off"}`}>
          <AnimatePresence mode="wait">
            {powered ? (
              <motion.div
                key={active.id}
                className="tv-feed"
                initial={{ opacity: 0, scaleY: 0.04, filter: "brightness(3)" }}
                animate={{ opacity: 1, scaleY: 1, filter: "brightness(1)" }}
                exit={{ opacity: 0, scaleY: 0.04, filter: "brightness(2.5)" }}
                transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
              >
                <img
                  src={active.img}
                  alt={active.title}
                  className="tv-bg-img"
                />
                <div className="tv-bg-vignette" />
                <div className="tv-osd">
                  <span className="tv-osd-badge">{active.badge}</span>
                  <div className="tv-osd-title">{active.title}</div>
                  <p className="tv-osd-sub">{active.sub}</p>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="standby"
                className="tv-standby"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <span>STANDBY</span>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="tv-glare" aria-hidden="true" />
          <div className="tv-scan" aria-hidden="true" />
        </div>

        <span className={`tv-led ${powered ? "on" : "off"}`} aria-hidden="true" />
        <div className="tv-neck" aria-hidden="true" />
        <div className="tv-stand" aria-hidden="true" />
      </Tilt3DCard>

      <div className="tv-remote" role="group" aria-label="TV display channels">
        <button
          type="button"
          className={`tv-power ${powered ? "active" : ""}`}
          onClick={() => setPowered((p) => !p)}
          title={powered ? "Turn TV to standby" : "Power on TV"}
          aria-label={powered ? "Turn TV off" : "Turn TV on"}
        >
          <Power size={15} />
        </button>
        {CHANNELS.map((ch, idx) => {
          const Icon = ch.icon;
          const isSelected = powered && idx === channelIdx;
          return (
            <button
              key={ch.id}
              type="button"
              className={`tv-ch ${isSelected ? "active" : ""}`}
              onClick={() => {
                setPowered(true);
                setChannelIdx(idx);
              }}
            >
              <Icon size={14} />
              <span>{ch.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
