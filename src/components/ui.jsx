import { useEffect, useRef } from "react";

export function useReveal() {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const nodes = root.matches("[data-reveal]")
      ? [root, ...root.querySelectorAll("[data-reveal]")]
      : [...root.querySelectorAll("[data-reveal]")];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.dataset.reveal = "in";
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return ref;
}

export function SectionHeader({ index, title, aside, light = false }) {
  return (
    <div
      data-reveal
      className={`flex items-center justify-between gap-6 border-t pt-8 text-sm md:text-base ${
        light ? "border-ink/15 text-ink" : "border-white/12 text-cream"
      }`}
    >
      <div className="flex items-center gap-6 md:gap-14">
        <span className="tabular-nums">({index})</span>
        <span className="font-semibold tracking-[0.22em] whitespace-nowrap uppercase md:tracking-[0.28em]">{title}</span>
      </div>
      {aside && <span className={`hidden text-right sm:inline ${light ? "text-ink/55" : "text-mute"}`}>{aside}</span>}
    </div>
  );
}

export function Arrow({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M7 17L17 7M9 7h8v8" />
    </svg>
  );
}
