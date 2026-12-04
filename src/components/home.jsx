import { useEffect, useRef } from "react";
import ParticlePortrait from "./particle-portrait";
import { Globe, useClock } from "./clock";
import { profile } from "../data";

export default function Home() {
  const content = useRef(null);
  const { time, ahead } = useClock(profile.timeZone);

  useEffect(() => {
    const node = content.current;
    const onScroll = () => {
      const progress = Math.min(
        Math.max(window.scrollY / (window.innerHeight * 0.8), 0),
        1,
      );
      node.style.opacity = String(1 - progress * 0.9);
      node.style.transform = `translate3d(0, ${progress * -60}px, 0)`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      id="top"
      className="relative min-h-[100svh] overflow-hidden bg-ink"
    >
      <div className="grain pointer-events-none absolute inset-0" />
      <div className="absolute inset-y-0 right-0 w-full opacity-45 md:right-[4%] md:w-[52%] md:opacity-100">
        <ParticlePortrait
          src="/images/bikram.png"
          crop={0.5}
          className="h-full w-full"
        />
      </div>

      <div
        ref={content}
        className="relative z-10 mx-auto flex min-h-[100svh] max-w-[calc(1400px+6rem)] flex-col justify-between px-6 pt-28 pb-10 md:px-12 md:pt-32 md:pb-14"
      >
        <div className="flex items-center gap-6">
          <Globe size={110} />
          <div>
            <p className="text-lg">
              <span className="font-semibold">{profile.city}</span>
              <span className="ml-3 font-semibold text-cream/55 tabular-nums">
                {time}
              </span>
            </p>
            <p className="mt-1 text-cream/60">
              {ahead === 0
                ? "Same time as London"
                : `${Math.abs(ahead)} hours ${ahead > 0 ? "ahead of" : "behind"} London`}
            </p>
          </div>
        </div>

        <div className="mt-16 max-w-2xl">
          <svg
            viewBox="0 0 24 24"
            className="mb-10 h-7 w-7 text-cream"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <path d="M6 6l12 12M18 9v9H9" />
          </svg>
          <h1 className="text-[clamp(2.9rem,6.4vw,5.6rem)] leading-[1.02] font-light tracking-[-0.03em]">
            Building software people rely on.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream/70 md:text-xl">
            I&rsquo;m Bikram, a full-stack software engineer based in Thimphu,
            Bhutan. I design, build and ship web products end to end, from the
            first pixel to the production server.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <a
              href="#contact"
              className="rounded-full bg-accent px-7 py-3.5 text-lg font-medium text-white transition-transform hover:scale-[1.04]"
            >
              Let&rsquo;s talk
            </a>
            <a
              href="#work"
              className="group inline-flex items-center gap-2 text-lg text-cream/80 transition-colors hover:text-cream"
            >
              See the work
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 transition-transform group-hover:translate-y-0.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <path d="M7 7l10 10M17 8v9H8" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
