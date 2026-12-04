import { useRef } from "react";
import { SectionHeader, useReveal } from "./ui";

function Lines({ first, second, className }) {
  return (
    <h2 className={`font-display text-[clamp(3.2rem,11vw,10rem)] leading-[0.92] font-extrabold tracking-[-0.045em] ${className}`}>
      {first}
      <br />
      <span className="font-sans font-light tracking-[-0.04em]">{second}</span>
    </h2>
  );
}

export default function Motto() {
  const root = useReveal();
  const stage = useRef(null);

  const onMove = (event) => {
    const rect = stage.current.getBoundingClientRect();
    stage.current.style.setProperty("--x", `${event.clientX - rect.left}px`);
    stage.current.style.setProperty("--y", `${event.clientY - rect.top}px`);
    stage.current.style.setProperty("--r", "190px");
  };

  return (
    <section id="motto" ref={root} className="relative bg-paper px-6 py-28 text-ink md:px-12 md:py-36">
      <div className="mx-auto max-w-[1400px]">
        <SectionHeader index="06" title="My motto" aside="Old advice, new tools" light />

        <div
          ref={stage}
          data-reveal
          onPointerMove={onMove}
          onPointerDown={onMove}
          onPointerLeave={() => stage.current.style.setProperty("--r", "0px")}
          className="relative mt-8 cursor-none py-14 md:mt-12 md:py-20"
          style={{ "--x": "50%", "--y": "50%", "--r": "0px" }}
        >
          <Lines first="Measure twice." second="Ship once." />
          <div
            className="absolute inset-0 bg-ink py-14 text-paper transition-[clip-path] duration-300 ease-out md:py-20"
            style={{ clipPath: "circle(var(--r) at var(--x) var(--y))" }}
            aria-hidden="true"
          >
            <Lines first="Ship once." second="Fix it twice." />
          </div>
        </div>
        <p data-reveal className="mt-12 flex items-center gap-3 text-ink/55">
          <span className="h-2 w-2 rounded-full bg-accent" />
          Hover or tap to read the honest version
        </p>
      </div>
    </section>
  );
}
