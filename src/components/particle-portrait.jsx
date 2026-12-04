import { useEffect, useRef } from "react";

const BUCKETS = 5;

function fitImage(image, width, height, crop) {
  const sourceHeight = image.naturalHeight * crop;
  const scale = Math.min(
    (height * 0.94) / sourceHeight,
    (width * 0.9) / image.naturalWidth,
  );
  const drawWidth = Math.round(image.naturalWidth * scale);
  const drawHeight = Math.round(sourceHeight * scale);
  return {
    x: Math.round((width - drawWidth) / 2),
    y: height - drawHeight,
    width: drawWidth,
    height: drawHeight,
    sourceHeight,
  };
}

function drawCropped(context, image, box, x, y) {
  context.drawImage(
    image,
    0,
    0,
    image.naturalWidth,
    box.sourceHeight,
    x,
    y,
    box.width,
    box.height,
  );
}

function buildParticles(image, box, width, height, step) {
  const sampler = document.createElement("canvas");
  sampler.width = box.width;
  sampler.height = box.height;
  const context = sampler.getContext("2d", { willReadFrequently: true });
  drawCropped(context, image, box, 0, 0);
  const { data } = context.getImageData(0, 0, box.width, box.height);

  const particles = [];
  for (let y = 0; y < box.height; y += step) {
    for (let x = 0; x < box.width; x += step) {
      const jx = Math.min(
        box.width - 1,
        Math.max(0, Math.round(x + (Math.random() - 0.5) * step)),
      );
      const jy = Math.min(
        box.height - 1,
        Math.max(0, Math.round(y + (Math.random() - 0.5) * step)),
      );
      const index = (jy * box.width + jx) * 4;
      if (data[index + 3] < 128) continue;

      const luminance =
        (0.299 * data[index] +
          0.587 * data[index + 1] +
          0.114 * data[index + 2]) /
        255;
      const tone = Math.min(1, Math.max(0, (luminance - 0.1) / 0.65));
      const fade = Math.min(1, (box.height - jy) / (box.height * 0.28));
      if (Math.random() > (0.5 + tone * 0.5) * fade) continue;

      const angle = Math.random() * Math.PI * 2;
      particles.push({
        tx: box.x + jx,
        ty: box.y + jy,
        x: Math.random() * width,
        y: Math.random() * height,
        vx: 0,
        vy: 0,
        size: 0.9 + tone * 1.1,
        bucket: Math.min(
          BUCKETS - 1,
          Math.floor((0.3 + tone * 0.7) * fade * BUCKETS),
        ),
        accent: Math.random() < 0.035,
        seed: Math.random() * 1000,
        dx: Math.cos(angle),
        dy: Math.sin(angle) - 0.4,
        spread: 0.4 + Math.random(),
      });
    }
  }
  return particles;
}

export default function ParticlePortrait({ src, crop = 1, className = "" }) {
  const photoRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const photo = photoRef.current;
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    const photoContext = photo.getContext("2d");
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const pointer = { x: -9999, y: -9999 };
    let particles = [];
    let width = 0;
    let height = 0;
    let ratio = 1;
    let pixels = null;
    let buffer = null;
    let frame = 0;
    let resizeTimer = 0;
    const image = new Image();

    const setup = () => {
      const rect = canvas.getBoundingClientRect();
      ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      [canvas, photo].forEach((layer) => {
        layer.width = Math.round(width * ratio);
        layer.height = Math.round(height * ratio);
      });

      const box = fitImage(image, width, height, crop);
      photoContext.setTransform(ratio, 0, 0, ratio, 0, 0);
      photoContext.clearRect(0, 0, width, height);
      drawCropped(photoContext, image, box, box.x, box.y);
      const fadeOut = photoContext.createLinearGradient(
        0,
        box.y + box.height * 0.7,
        0,
        height,
      );
      fadeOut.addColorStop(0, "rgba(0,0,0,0)");
      fadeOut.addColorStop(1, "rgba(0,0,0,1)");
      photoContext.globalCompositeOperation = "destination-out";
      photoContext.fillStyle = fadeOut;
      photoContext.fillRect(0, 0, width, height);
      photoContext.globalCompositeOperation = "source-over";

      pixels = context.createImageData(canvas.width, canvas.height);
      buffer = new Uint32Array(pixels.data.buffer);
      particles = buildParticles(
        image,
        box,
        width,
        height,
        width < 640 ? 2.8 : 2.2,
      );
      particles.forEach((particle) => {
        const alpha = particle.accent
          ? 255
          : Math.round(((particle.bucket + 1) / BUCKETS) * 255);
        particle.color = particle.accent
          ? ((alpha << 24) | (240 << 16) | (108 << 8) | 108) >>> 0
          : ((alpha << 24) | (234 << 16) | (240 << 8) | 242) >>> 0;
        particle.pixels = Math.max(1, Math.round(particle.size * ratio));
        if (reduce) {
          particle.x = particle.tx;
          particle.y = particle.ty;
        }
      });
      if (reduce) draw(0);
    };

    const draw = (time) => {
      const scroll = Math.min(
        1,
        Math.max(0, window.scrollY / (window.innerHeight * 0.85)),
      );
      const radius = 110;
      const columns = canvas.width;
      const rows = canvas.height;
      buffer.fill(0);

      for (const particle of particles) {
        if (!reduce) {
          const drift = Math.sin(time * 0.0012 + particle.seed) * 0.7;
          const scatter = scroll * scroll * 380 * particle.spread;
          const targetX = particle.tx + drift + particle.dx * scatter;
          const targetY =
            particle.ty +
            Math.cos(time * 0.001 + particle.seed) * 0.7 +
            particle.dy * scatter;

          particle.vx += (targetX - particle.x) * 0.045;
          particle.vy += (targetY - particle.y) * 0.045;

          const offsetX = particle.x - pointer.x;
          const offsetY = particle.y - pointer.y;
          const distance = Math.hypot(offsetX, offsetY);
          if (distance < radius && distance > 0.01) {
            const push = (1 - distance / radius) * 5.5;
            particle.vx += (offsetX / distance) * push;
            particle.vy += (offsetY / distance) * push;
          }

          particle.vx *= 0.8;
          particle.vy *= 0.8;
          particle.x += particle.vx;
          particle.y += particle.vy;
        }
        const left = Math.round(particle.x * ratio);
        const top = Math.round(particle.y * ratio);
        const size = particle.pixels;
        if (left < 0 || top < 0 || left + size > columns || top + size > rows)
          continue;
        for (let row = 0; row < size; row += 1) {
          const offset = (top + row) * columns + left;
          for (let column = 0; column < size; column += 1)
            buffer[offset + column] = particle.color;
        }
      }

      context.putImageData(pixels, 0, 0);
      canvas.style.opacity = String(1 - scroll * 0.9);
      photo.style.opacity = String(1 - scroll);
    };

    const loop = (time) => {
      if (window.scrollY < window.innerHeight * 1.1) draw(time);
      frame = requestAnimationFrame(loop);
    };

    const onPointer = (event) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      photo.style.setProperty("--mx", `${pointer.x}px`);
      photo.style.setProperty("--my", `${pointer.y}px`);
    };
    const onLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
      photo.style.setProperty("--mx", "-999px");
      photo.style.setProperty("--my", "-999px");
    };
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(setup, 200);
    };

    image.onload = () => {
      setup();
      if (!reduce) frame = requestAnimationFrame(loop);
    };
    image.src = src;
    window.addEventListener("pointermove", onPointer, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", onResize);

    return () => {
      image.onload = null;
      cancelAnimationFrame(frame);
      window.clearTimeout(resizeTimer);
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", onResize);
    };
  }, [src, crop]);

  const spotlight =
    "radial-gradient(circle 140px at var(--mx) var(--my), #000 30%, transparent 100%)";

  return (
    <div className={`relative ${className}`} aria-hidden="true">
      <canvas
        ref={photoRef}
        className="absolute inset-0 h-full w-full brightness-[0.8] contrast-125 grayscale"
        style={{
          "--mx": "-999px",
          "--my": "-999px",
          maskImage: spotlight,
          WebkitMaskImage: spotlight,
        }}
      />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
