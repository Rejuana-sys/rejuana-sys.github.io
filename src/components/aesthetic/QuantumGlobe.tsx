"use client";

import { useEffect, useRef } from "react";
import land from "@/resources/earth-land-points.json";

const DEG = Math.PI / 180;
const IMAGE_WIDTH = 1672;
const IMAGE_HEIGHT = 941;
// Match the inner sphere's rim in the stationary network image.
const CENTER_X = 1631;
const CENTER_Y = 435;
const RADIUS = 351;
const PERIOD = 140;
const LATITUDE = 10 * DEG;
const INITIAL_LONGITUDE = -65 * DEG;
const colors = ["#8C795B", "#B8A080", "#D5BD95", "#E8D3A8"];

const landPoints = land.map(([longitude, latitude], i) => {
  const lat = latitude * DEG;
  const lon = longitude * DEG;
  const cosLat = Math.cos(lat);
  return {
    x: cosLat * Math.cos(lon),
    y: cosLat * Math.sin(lon),
    z: Math.sin(lat),
    shade: ((i * 37) % 101) / 101,
  };
});

export function QuantumGlobe() {
  const layerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const layer = layerRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!layer || !canvas || !ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const shell = new Image();
    let ready = false;
    let raf = 0;
    let elapsed = 0;
    let lastDraw = 0;
    let lastTime = 0;
    let w = 0;
    let h = 0;
    let scale = 1;
    let cx = 0;
    let cy = 0;
    let radius = 0;

    function resize() {
      if (!canvas || !layer || !ctx) return;
      w = layer.clientWidth;
      h = layer.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      scale = Math.max(w / IMAGE_WIDTH, h / IMAGE_HEIGHT);
      const positionX = window.matchMedia("(max-width: 640px)").matches ? .77 : 1;
      cx = (w - IMAGE_WIDTH * scale) * positionX + CENTER_X * scale;
      cy = (h - IMAGE_HEIGHT * scale) * .5 + CENTER_Y * scale;
      radius = RADIUS * scale;
      if (ready) draw();
    }

    function draw() {
      if (!ctx || w === 0 || h === 0) return;
      ctx.clearRect(0, 0, w, h);
      const lon = INITIAL_LONGITUDE + elapsed * 2 * Math.PI / PERIOD;
      const cosLon = Math.cos(lon);
      const sinLon = Math.sin(lon);
      const cosLat = Math.cos(LATITUDE);
      const sinLat = Math.sin(LATITUDE);
      const paths = colors.map(() => new Path2D());

      for (const point of landPoints) {
        const across = point.y * cosLon - point.x * sinLon;
        const forward = point.x * cosLon + point.y * sinLon;
        const up = point.z * cosLat - forward * sinLat;
        const depth = point.z * sinLat + forward * cosLat;
        // The back hemisphere never shows through the planet.
        if (depth <= .025) continue;
        const x = cx + radius * across;
        const y = cy - radius * up;
        if (x < -3 || x > w + 3 || y < -3 || y > h + 3) continue;

        const light = Math.max(0, Math.min(.999, .23 + .35 * depth - .18 * across + .45 * point.shade));
        const dotRadius = scale * (.58 + .75 * Math.sqrt(depth));
        const path = paths[Math.floor(light * colors.length)];
        path.moveTo(x + dotRadius, y);
        path.arc(x, y, dotRadius, 0, 2 * Math.PI);
      }

      for (let i = 0; i < paths.length; i++) {
        ctx.fillStyle = colors[i];
        ctx.fill(paths[i]);
      }
    }

    function frame(timestamp: number) {
      if (reducedMotion.matches || document.hidden || !ready) {
        raf = 0;
        return;
      }
      if (!lastTime) lastTime = timestamp;
      if (timestamp - lastDraw >= 1000 / 30) {
        elapsed = (elapsed + (timestamp - lastTime) / 1000) % PERIOD;
        lastDraw = timestamp;
        lastTime = timestamp;
        draw();
      }
      raf = requestAnimationFrame(frame);
    }

    function syncMotion() {
      if (!layer) return;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      lastTime = 0;
      if (!ready || reducedMotion.matches) {
        layer.removeAttribute("data-ready");
        return;
      }
      resize();
      layer.setAttribute("data-ready", "true");
      if (!document.hidden) raf = requestAnimationFrame(frame);
    }

    shell.onload = () => {
      ready = true;
      syncMotion();
    };
    shell.src = "/images/quantum-network-shell.webp";
    window.addEventListener("resize", resize);
    // Preserve synchronization between the background and the canvas as
    // the viewport changes, including on mobile.
    const observer = new ResizeObserver(resize);
    observer.observe(layer);
    reducedMotion.addEventListener("change", syncMotion);
    document.addEventListener("visibilitychange", syncMotion);

    return () => {
      shell.onload = null;
      if (raf) cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      reducedMotion.removeEventListener("change", syncMotion);
      document.removeEventListener("visibilitychange", syncMotion);
    };
  }, []);

  return (
    <div ref={layerRef} className="quantum-globe-background" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}
