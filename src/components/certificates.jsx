import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { certificates } from "../data";
import { SectionHeader, useReveal } from "./ui";

const ISSUERS = ["All", ...new Set(certificates.map((item) => item.issuer))];
const AUTOPLAY = 5000;

function Chevron({ flip = false }) {
  return (
    <svg viewBox="0 0 24 24" className={`h-5 w-5 ${flip ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M15 5l-7 7 7 7" />
    </svg>
  );
}

function Lightbox({ items, index, onClose, onStep }) {
  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onStep(1);
      if (event.key === "ArrowLeft") onStep(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, onStep]);

  const item = items[index];

  return (
    <div className="fixed inset-0 z-[90] flex flex-col bg-black/90 p-4 backdrop-blur-md md:p-10" role="dialog" aria-modal="true" aria-label={item.title} onClick={onClose}>
      <div className="flex items-center justify-between text-cream" onClick={(event) => event.stopPropagation()}>
        <p className="text-sm text-mute tabular-nums">
          {String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
        </p>
        <button type="button" onClick={onClose} className="rounded-full border border-white/30 px-5 py-2 transition-colors hover:border-white">
          Close
        </button>
      </div>
      <div className="flex min-h-0 flex-1 items-center justify-center gap-4 py-6">
        <button type="button" aria-label="Previous certificate" onClick={(event) => { event.stopPropagation(); onStep(-1); }} className="hidden h-14 w-14 shrink-0 place-items-center rounded-full border border-white/25 text-cream transition-colors hover:bg-white hover:text-ink md:grid">
          <Chevron />
        </button>
        <img
          key={item.image}
          src={`/images/certificates/${item.image}`}
          alt={`${item.title} certificate from ${item.issuer}`}
          className="max-h-full max-w-full rounded-xl object-contain shadow-[0_40px_120px_rgba(0,0,0,0.7)]"
          onClick={(event) => event.stopPropagation()}
        />
        <button type="button" aria-label="Next certificate" onClick={(event) => { event.stopPropagation(); onStep(1); }} className="hidden h-14 w-14 shrink-0 place-items-center rounded-full border border-white/25 text-cream transition-colors hover:bg-white hover:text-ink md:grid">
          <Chevron flip />
        </button>
      </div>
      <div className="text-center text-cream" onClick={(event) => event.stopPropagation()}>
        <p className="text-xl font-medium">{item.title}</p>
        <p className="mt-1 text-mute">
          {item.issuer} · {item.date}
        </p>
      </div>
    </div>
  );
}

export default function Certificates() {
  const root = useReveal();
  const stage = useRef(null);
  const drag = useRef(null);
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [lightbox, setLightbox] = useState(false);

  const items = useMemo(
    () => (filter === "All" ? certificates : certificates.filter((item) => item.issuer === filter)),
    [filter],
  );

  const step = useCallback(
    (direction) => setActive((value) => (value + direction + items.length) % items.length),
    [items.length],
  );

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.3 });
    observer.observe(stage.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (paused || !inView || lightbox || reduce || items.length < 2) return;
    const timer = window.setTimeout(() => step(1), AUTOPLAY);
    return () => window.clearTimeout(timer);
  }, [active, paused, inView, lightbox, items.length, step]);

  const choose = (issuer) => {
    setFilter(issuer);
    setActive(0);
  };

  const onPointerDown = (event) => {
    drag.current = { x: event.clientX, moved: false };
  };
  const onPointerMove = (event) => {
    if (drag.current && Math.abs(event.clientX - drag.current.x) > 8) drag.current.moved = true;
  };
  const onPointerUp = (event) => {
    if (!drag.current) return;
    const delta = event.clientX - drag.current.x;
    if (Math.abs(delta) > 50) step(delta < 0 ? 1 : -1);
    setTimeout(() => {
      drag.current = null;
    }, 0);
  };

  const onCardClick = (offset) => {
    if (drag.current?.moved) return;
    if (offset === 0) setLightbox(true);
    else step(offset);
  };

  const current = items[active];

  return (
    <section id="certificates" ref={root} className="relative overflow-hidden bg-ink px-6 pb-28 md:px-12 md:pb-36">
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-[700px] w-[1100px] -translate-x-1/2 -translate-y-1/3 rounded-full bg-accent/15 blur-[140px]" />
      <div className="relative mx-auto max-w-[1400px]">
        <SectionHeader index="05" title="Certificates" aside={`${certificates.length} and counting`} />

        <div className="mt-20 flex flex-wrap items-end justify-between gap-10 md:mt-28">
          <h2 data-reveal className="max-w-3xl text-[clamp(2.4rem,5vw,4.4rem)] leading-[1.05] font-light tracking-[-0.03em]">
            Always <strong className="font-display font-extrabold">learning</strong>, on and off the clock.
          </h2>
          <div data-reveal className="flex max-w-xl flex-wrap gap-2" role="tablist" aria-label="Filter by issuer">
            {ISSUERS.map((issuer) => (
              <button
                key={issuer}
                type="button"
                role="tab"
                aria-selected={filter === issuer}
                onClick={() => choose(issuer)}
                className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                  filter === issuer ? "border-cream bg-cream text-ink" : "border-white/15 text-cream/75 hover:border-white/50 hover:text-cream"
                }`}
              >
                {issuer}
              </button>
            ))}
          </div>
        </div>

        <div
          ref={stage}
          data-reveal
          tabIndex={0}
          aria-roledescription="carousel"
          aria-label="Certificates"
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") step(1);
            if (event.key === "ArrowLeft") step(-1);
            if (event.key === "Enter") setLightbox(true);
          }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={() => (drag.current = null)}
          className="relative mt-16 h-[clamp(240px,46vw,560px)] touch-pan-y outline-none select-none [perspective:1600px]"
        >
          {items.map((item, index) => {
            let offset = index - active;
            if (offset > items.length / 2) offset -= items.length;
            if (offset < -items.length / 2) offset += items.length;
            const distance = Math.abs(offset);
            const hidden = distance > 2;

            return (
              <button
                key={item.image}
                type="button"
                tabIndex={-1}
                aria-label={offset === 0 ? `Open ${item.title} full size` : `Show ${item.title}`}
                onClick={() => onCardClick(offset)}
                className="group absolute top-1/2 left-1/2 w-[min(78vw,740px)] transition-[transform,opacity,filter] duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)]"
                style={{
                  transform: `translate(-50%, -50%) translateX(${offset * 58}%) translateZ(${-distance * 160}px) rotateY(${offset * -24}deg)`,
                  opacity: hidden ? 0 : 1 - distance * 0.28,
                  filter: offset === 0 ? "none" : `brightness(${1 - distance * 0.3})`,
                  zIndex: 20 - distance,
                  pointerEvents: hidden ? "none" : "auto",
                }}
              >
                <div className="relative overflow-hidden rounded-2xl bg-white p-2 shadow-[0_40px_100px_rgba(0,0,0,0.55)] ring-1 ring-white/10 md:p-3">
                  <img
                    src={`/images/certificates/${item.image}`}
                    alt=""
                    draggable="false"
                    loading={distance > 1 ? "lazy" : "eager"}
                    className="aspect-[1.414] w-full rounded-xl bg-white object-contain"
                  />
                  {offset === 0 && (
                    <span className="absolute right-5 bottom-5 inline-flex items-center gap-2 rounded-full bg-ink/85 px-4 py-2 text-sm text-cream opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                      View full size
                      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                        <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                      </svg>
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-14 grid items-end gap-8 md:grid-cols-[1fr_auto]">
          <div aria-live="polite">
            <p className="text-mute tabular-nums">
              {String(active + 1).padStart(2, "0")} <span className="text-white/25">/ {String(items.length).padStart(2, "0")}</span>
            </p>
            <h3 key={current.title} className="mt-3 font-display text-[clamp(1.8rem,3.6vw,3rem)] leading-tight font-extrabold tracking-[-0.03em]">
              {current.title}
            </h3>
            <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-lg text-mute">
              <span className="inline-flex items-center gap-2 text-cream">
                <span className="h-2 w-2 rounded-full bg-accent" />
                {current.issuer}
              </span>
              <span>{current.date}</span>
              <span>{current.note}</span>
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button type="button" aria-label="Previous certificate" onClick={() => step(-1)} className="grid h-14 w-14 place-items-center rounded-full border border-white/25 transition-colors hover:bg-cream hover:text-ink">
              <Chevron />
            </button>
            <button type="button" aria-label="Next certificate" onClick={() => step(1)} className="grid h-14 w-14 place-items-center rounded-full bg-accent text-white transition-transform hover:scale-105">
              <Chevron flip />
            </button>
          </div>
        </div>

        <div className="mt-10 flex gap-1.5">
          {items.map((item, index) => (
            <button
              key={item.image}
              type="button"
              aria-label={`Go to ${item.title}`}
              onClick={() => setActive(index)}
              className="relative h-1 flex-1 overflow-hidden rounded-full bg-white/12"
            >
              <span
                className={`absolute inset-0 origin-left rounded-full ${index < active ? "bg-cream/60" : "bg-cream"}`}
                style={{
                  transform: `scaleX(${index < active ? 1 : 0})`,
                  animation: index === active && !paused && inView && !lightbox ? `cert-progress ${AUTOPLAY}ms linear forwards` : "none",
                }}
              />
            </button>
          ))}
        </div>
      </div>

      {lightbox && <Lightbox items={items} index={active} onClose={() => setLightbox(false)} onStep={step} />}
    </section>
  );
}
