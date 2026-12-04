import { useEffect, useRef, useState } from "react";

function offsetHours(timeZone, date) {
  const local = new Date(date.toLocaleString("en-US", { timeZone }));
  const utc = new Date(date.toLocaleString("en-US", { timeZone: "UTC" }));
  return (local - utc) / 3_600_000;
}

export function useClock(timeZone, options = { hour: "2-digit", minute: "2-digit", hour12: false }) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 15_000);
    return () => window.clearInterval(timer);
  }, []);

  const time = now.toLocaleTimeString("en-GB", { ...options, timeZone });
  const ahead = offsetHours(timeZone, now) - offsetHours("Europe/London", now);
  return { time, ahead };
}

const POINT_COUNT = 420;
const POINTS = Array.from({ length: POINT_COUNT }, (_, index) => {
  const y = 1 - (index / (POINT_COUNT - 1)) * 2;
  const radius = Math.sqrt(1 - y * y);
  const theta = index * Math.PI * (3 - Math.sqrt(5));
  return [Math.cos(theta) * radius, y, Math.sin(theta) * radius];
});

const PIN = (() => {
  const lat = (27.47 * Math.PI) / 180;
  const lon = (89.64 * Math.PI) / 180;
  return [Math.cos(lat) * Math.cos(lon), Math.sin(lat), Math.cos(lat) * Math.sin(lon)];
})();

export function Globe({ size = 120 }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas.getContext("2d");
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * ratio;
    canvas.height = size * ratio;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const center = size / 2;
    const radius = size / 2 - 4;
    let frame = 0;

    const project = ([x, y, z], spin) => {
      const cos = Math.cos(spin);
      const sin = Math.sin(spin);
      const rx = x * cos - z * sin;
      const rz = x * sin + z * cos;
      const tilt = 0.35;
      const ry = y * Math.cos(tilt) - rz * Math.sin(tilt);
      const depth = y * Math.sin(tilt) + rz * Math.cos(tilt);
      return [center + rx * radius, center - ry * radius, depth];
    };

    const draw = (time) => {
      const spin = reduce ? -1.2 : time * 0.00025 - 1.2;
      context.clearRect(0, 0, size, size);
      context.strokeStyle = "rgba(242,240,234,0.35)";
      context.lineWidth = 1;
      context.beginPath();
      context.arc(center, center, radius + 2, 0, Math.PI * 2);
      context.stroke();

      for (const point of POINTS) {
        const [x, y, depth] = project(point, spin);
        context.fillStyle = `rgba(242,240,234,${depth > 0 ? 0.25 + depth * 0.6 : 0.08})`;
        context.fillRect(x - 0.8, y - 0.8, 1.6, 1.6);
      }

      const [px, py, pd] = project(PIN, spin);
      if (pd > -0.1) {
        context.strokeStyle = "rgba(108,108,240,0.9)";
        context.beginPath();
        context.moveTo(px, py);
        context.lineTo(px, py - 14);
        context.stroke();
        context.fillStyle = "#6c6cf0";
        context.beginPath();
        context.arc(px, py - 14, 3.5, 0, Math.PI * 2);
        context.fill();
      }
      if (!reduce) frame = requestAnimationFrame(draw);
    };

    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [size]);

  return <canvas ref={ref} style={{ width: size, height: size }} aria-hidden="true" />;
}
