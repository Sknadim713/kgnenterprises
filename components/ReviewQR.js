"use client";
import { useRef } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { biz } from "../lib/config";

export default function ReviewQR() {
  const box = useRef(null);
  const download = () => {
    const canvas = box.current?.querySelector("canvas");
    if (!canvas) return;
    const a = document.createElement("a");
    a.href = canvas.toDataURL("image/png");
    a.download = "kgn-enterprises-review-qr.png";
    a.click();
  };
  return (
    <div className="qr-wrap">
      <div className="qr-box" ref={box}>
        <QRCodeCanvas value={biz.reviewUrl} size={220} marginSize={2} level="M" />
      </div>
      <div className="stars" role="img" aria-label="5 stars">
        {[0, 1, 2, 3, 4].map((i) => <span key={i} style={{ animationDelay: `${i * 0.12}s` }}>★</span>)}
      </div>
      <button className="btn ghost" onClick={download}>Download QR</button>
    </div>
  );
}
