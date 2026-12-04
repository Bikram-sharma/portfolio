import { useEffect, useRef } from "react";

export default function Cursor() {
  const dot = useRef(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    const node = dot.current;
    const target = { x: -100, y: -100 };
    const current = { x: -100, y: -100 };
    let scale = 1;
    let goal = 1;
    let frame = 0;

    const onMove = (event) => {
      target.x = event.clientX;
      target.y = event.clientY;
      const element = event.target instanceof Element ? event.target : null;
      goal = element?.closest("[data-preview], .cursor-none") ? 0 : element?.closest("a, button, input, textarea, [tabindex]") ? 3.2 : 1;
      node.style.opacity = "1";
    };
    const onLeave = () => {
      node.style.opacity = "0";
    };
    const tick = () => {
      current.x += (target.x - current.x) * 0.22;
      current.y += (target.y - current.y) * 0.22;
      scale += (goal - scale) * 0.18;
      node.style.transform = `translate3d(${current.x}px, ${current.y}px, 0) translate(-50%, -50%) scale(${scale})`;
      frame = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    frame = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={dot}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[100] hidden h-3 w-3 rounded-full bg-white opacity-0 mix-blend-difference md:block"
    />
  );
}
