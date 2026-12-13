"use client";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Rotate3D, Sparkles } from "lucide-react";
import { BASE_PATH } from "../lib/config";

const TEXTURE_MODES = [
  { id: "4k", label: "4K Screen", src: `${BASE_PATH}/images/tv-screen-bg.jpg`, glow: 0x1f6bff },
  { id: "repair", label: "Inside Repair", src: `${BASE_PATH}/images/led-tv-repair.jpg`, glow: 0xffb020 },
  { id: "parts", label: "Spare Boards", src: `${BASE_PATH}/images/tv-spare-parts.jpg`, glow: 0x25d366 },
];

export default function ThreeTvStage() {
  const mountRef = useRef(null);
  const screenMatRef = useRef(null);
  const glowLightRef = useRef(null);
  const texturesRef = useRef({});
  const targetRotRef = useRef({ x: 0.08, y: -0.28 });
  const dragRef = useRef({ active: false, lastX: 0, lastY: 0 });
  const [modeIdx, setModeIdx] = useState(0);
  const [webglError, setWebglError] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer;
    let frameId;
    const disposables = [];

    try {
      const width = container.clientWidth || 560;
      const height = container.clientHeight || 380;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
      camera.position.set(0, 0.15, 5.4);

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      container.innerHTML = "";
      container.appendChild(renderer.domElement);

      // Lighting
      const ambient = new THREE.AmbientLight(0xdce8ff, 0.9);
      scene.add(ambient);

      const keyLight = new THREE.DirectionalLight(0xffffff, 1.35);
      keyLight.position.set(3, 4, 5);
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0x1f6bff, 1.1);
      rimLight.position.set(-4, 1.5, -2);
      scene.add(rimLight);

      const glowLight = new THREE.PointLight(0x1f6bff, 2.2, 8);
      glowLight.position.set(0, 0, -0.7);
      scene.add(glowLight);
      glowLightRef.current = glowLight;

      // Load textures for the 3D TV screen
      const loader = new THREE.TextureLoader();
      TEXTURE_MODES.forEach((m) => {
        const tex = loader.load(m.src);
        tex.colorSpace = THREE.SRGBColorSpace;
        texturesRef.current[m.id] = tex;
        disposables.push(tex);
      });

      // 3D TV assembly
      const tvGroup = new THREE.Group();
      scene.add(tvGroup);

      // Outer slim bezel
      const bezelGeo = new THREE.BoxGeometry(3.56, 2.12, 0.12);
      const bezelMat = new THREE.MeshStandardMaterial({
        color: 0x151e30,
        metalness: 0.72,
        roughness: 0.28,
      });
      const bezel = new THREE.Mesh(bezelGeo, bezelMat);
      tvGroup.add(bezel);
      disposables.push(bezelGeo, bezelMat);

      // Back chassis hump
      const backGeo = new THREE.BoxGeometry(2.6, 1.45, 0.14);
      const backMat = new THREE.MeshStandardMaterial({
        color: 0x0e1524,
        metalness: 0.5,
        roughness: 0.45,
      });
      const backChassis = new THREE.Mesh(backGeo, backMat);
      backChassis.position.set(0, -0.08, -0.1);
      tvGroup.add(backChassis);
      disposables.push(backGeo, backMat);

      // Glowing Ambilight halo plane behind TV
      const haloGeo = new THREE.PlaneGeometry(4.2, 2.65);
      const haloMat = new THREE.MeshBasicMaterial({
        color: 0x1f6bff,
        transparent: true,
        opacity: 0.18,
        side: THREE.DoubleSide,
      });
      const halo = new THREE.Mesh(haloGeo, haloMat);
      halo.position.set(0, 0, -0.25);
      tvGroup.add(halo);
      disposables.push(haloGeo, haloMat);

      // Screen plane
      const screenGeo = new THREE.PlaneGeometry(3.36, 1.92);
      const screenMat = new THREE.MeshStandardMaterial({
        map: texturesRef.current[TEXTURE_MODES[0].id],
        emissiveMap: texturesRef.current[TEXTURE_MODES[0].id],
        emissive: new THREE.Color(0xffffff),
        emissiveIntensity: 0.65,
        roughness: 0.18,
        metalness: 0.08,
      });
      screenMatRef.current = screenMat;
      const screen = new THREE.Mesh(screenGeo, screenMat);
      screen.position.z = 0.064;
      tvGroup.add(screen);
      disposables.push(screenGeo, screenMat);

      // Neck and metallic stand base
      const neckGeo = new THREE.BoxGeometry(0.24, 0.42, 0.1);
      const standMat = new THREE.MeshStandardMaterial({
        color: 0x26354d,
        metalness: 0.85,
        roughness: 0.22,
      });
      const neck = new THREE.Mesh(neckGeo, standMat);
      neck.position.set(0, -1.24, -0.02);
      tvGroup.add(neck);

      const baseGeo = new THREE.BoxGeometry(1.45, 0.06, 0.52);
      const base = new THREE.Mesh(baseGeo, standMat);
      base.position.set(0, -1.45, 0.06);
      tvGroup.add(base);
      disposables.push(neckGeo, baseGeo, standMat);

      // Orbiting 3D LED pixel / circuit prisms
      const prismGeo = new THREE.BoxGeometry(0.11, 0.11, 0.11);
      const colors = [0x1f6bff, 0xffb020, 0x25d366, 0x38bdf8];
      const prisms = [];
      for (let i = 0; i < 14; i++) {
        const mat = new THREE.MeshStandardMaterial({
          color: colors[i % colors.length],
          emissive: colors[i % colors.length],
          emissiveIntensity: 0.35,
          metalness: 0.4,
          roughness: 0.25,
        });
        const mesh = new THREE.Mesh(prismGeo, mat);
        const angle = (i / 14) * Math.PI * 2;
        const radius = 2.35 + (i % 3) * 0.28;
        mesh.userData = {
          angle,
          radius,
          speed: 0.25 + (i % 4) * 0.08,
          yOffset: ((i % 5) - 2) * 0.32,
        };
        scene.add(mesh);
        prisms.push(mesh);
        disposables.push(mat);
      }
      disposables.push(prismGeo);

      const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
      const clock = new THREE.Clock();

      const animate = () => {
        const t = clock.getElapsedTime();
        if (!dragRef.current.active && !reducedMotion) {
          tvGroup.position.y = Math.sin(t * 1.4) * 0.06;
          tvGroup.rotation.y += (targetRotRef.current.y + Math.sin(t * 0.55) * 0.16 - tvGroup.rotation.y) * 0.06;
          tvGroup.rotation.x += (targetRotRef.current.x - tvGroup.rotation.x) * 0.06;
        } else {
          tvGroup.rotation.y += (targetRotRef.current.y - tvGroup.rotation.y) * 0.12;
          tvGroup.rotation.x += (targetRotRef.current.x - tvGroup.rotation.x) * 0.12;
        }

        prisms.forEach((p, idx) => {
          const a = p.userData.angle + (reducedMotion ? 0 : t * p.userData.speed);
          p.position.x = Math.cos(a) * p.userData.radius;
          p.position.z = Math.sin(a) * 0.9 - 0.35;
          p.position.y = p.userData.yOffset + (reducedMotion ? 0 : Math.sin(t * 1.3 + idx) * 0.12);
          if (!reducedMotion) {
            p.rotation.x += 0.012;
            p.rotation.y += 0.015;
          }
        });

        haloMat.color.copy(glowLight.color);
        renderer.render(scene, camera);
        frameId = requestAnimationFrame(animate);
      };
      animate();

      const resizeObserver = new ResizeObserver(() => {
        if (!container) return;
        const w = container.clientWidth || 560;
        const h = container.clientHeight || 380;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      });
      resizeObserver.observe(container);

      return () => {
        cancelAnimationFrame(frameId);
        resizeObserver.disconnect();
        disposables.forEach((d) => d.dispose?.());
        renderer.dispose();
      };
    } catch {
      setWebglError(true);
    }
  }, []);

  const switchMode = (idx) => {
    setModeIdx(idx);
    const mode = TEXTURE_MODES[idx];
    if (screenMatRef.current && texturesRef.current[mode.id]) {
      const tex = texturesRef.current[mode.id];
      screenMatRef.current.map = tex;
      screenMatRef.current.emissiveMap = tex;
      screenMatRef.current.needsUpdate = true;
    }
    if (glowLightRef.current) {
      glowLightRef.current.color.setHex(mode.glow);
    }
  };

  const onPointerDown = (e) => {
    dragRef.current = { active: true, lastX: e.clientX, lastY: e.clientY };
  };
  const onPointerMove = (e) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.lastX;
    const dy = e.clientY - dragRef.current.lastY;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
    targetRotRef.current.y = Math.max(-0.9, Math.min(0.9, targetRotRef.current.y + dx * 0.008));
    targetRotRef.current.x = Math.max(-0.35, Math.min(0.35, targetRotRef.current.x + dy * 0.006));
  };
  const onPointerUp = () => {
    dragRef.current.active = false;
  };

  return (
    <div className="three-wrap">
      <div className="three-head">
        <div>
          <span className="eyebrow"><Sparkles size={14} /> Interactive 3D TV Model</span>
          <h3>Drag &amp; Inspect in 3D</h3>
          <p>Rotate the LED TV in real time and preview display, internal repair, and spare boards.</p>
        </div>
        <div className="three-controls" role="group" aria-label="3D TV texture modes">
          {TEXTURE_MODES.map((m, idx) => (
            <button
              key={m.id}
              type="button"
              className={`pill-btn ${modeIdx === idx ? "active" : ""}`}
              onClick={() => switchMode(idx)}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {webglError ? (
        <div className="three-fallback">
          <img src={TEXTURE_MODES[modeIdx].src} alt="LED TV showcase" />
        </div>
      ) : (
        <div
          ref={mountRef}
          className="three-canvas"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerLeave={onPointerUp}
          role="img"
          aria-label="Interactive 3D LED TV display model"
        />
      )}

      <div className="three-hint">
        <Rotate3D size={15} />
        <span>Click and drag anywhere on the 3D TV to rotate</span>
      </div>
    </div>
  );
}
