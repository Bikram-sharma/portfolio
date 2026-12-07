import { useEffect, useRef, useState } from "react";
import { clientWork, projects } from "../data";
import { Arrow, SectionHeader, useReveal } from "./ui";

function usePreview() {
  const node = useRef(null);
  const [active, setActive] = useState(null);

  useEffect(() => {
    const preview = node.current;
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let frame = 0;

    const onMove = (event) => {
      target.x = event.clientX;
      target.y = event.clientY;
    };
    const tick = () => {
      current.x += (target.x - current.x) * 0.16;
      current.y += (target.y - current.y) * 0.16;
      preview.style.transform = `translate3d(${current.x}px, ${current.y}px, 0)`;
      frame = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    frame = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return { node, active, setActive };
}

function Row({ index, title, copy, children, aside }) {
  return (
    <div className="grid gap-5 border-t border-white/12 py-10 md:py-12">
      <div className="flex items-start justify-between gap-6 text-mute">
        <span className="tabular-nums">0{index + 1}</span>
        {aside}
      </div>
      <h3 className="font-display text-[clamp(2.6rem,7vw,6rem)] leading-[0.95] font-extrabold tracking-[-0.035em] transition-transform duration-500 group-hover:translate-x-3">
        {title}
      </h3>
      <p className="max-w-2xl text-lg leading-relaxed text-cream/60 md:text-xl">
        {copy}
      </p>
      {children}
    </div>
  );
}

export default function Projects() {
  const root = useReveal();
  const { node, active, setActive } = usePreview();

  return (
    <section
      id="work"
      ref={root}
      className="relative bg-ink px-6 py-28 md:px-12 md:py-36"
    >
      <div className="mx-auto max-w-[1400px]">
        <SectionHeader
          index="03"
          title="Selected work"
          aside="Team and personal"
        />

        <div data-reveal className="mt-20 md:mt-28">
          <h2 className="text-[clamp(2.4rem,5vw,4.4rem)] leading-[1.05] font-light tracking-[-0.03em]">
            Projects I have worked on
          </h2>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-cream/60">
            The Conchie product suite I work on at T3 Cloud, plus projects I
            designed and shipped on my own.
          </p>
        </div>

        <ul className="mt-16">
          {clientWork.map((work, index) => (
            <li key={work.title} data-reveal>
              <a
                href={work.href}
                target="_blank"
                rel="noreferrer"
                className="group block"
              >
                <Row
                  index={index}
                  title={work.title}
                  copy={work.copy}
                  aside={
                    <span className="inline-flex items-center gap-4">
                      <span className="rounded-full border border-white/15 px-3 py-1 text-sm">
                        Live platform
                      </span>
                      <Arrow className="h-6 w-6 text-cream transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                    </span>
                  }
                >
                  <p className="flex flex-wrap items-center gap-x-6 gap-y-2 text-mute">
                    {work.meta}
                    <span className="inline-flex items-center gap-2 text-cream">
                      <span className="h-2 w-2 rounded-full bg-accent" />
                      {work.org}
                    </span>
                  </p>
                </Row>
              </a>
            </li>
          ))}
        </ul>

        <div
          data-reveal
          className="mt-28 flex flex-wrap items-end justify-between gap-6"
        >
          <div>
            <p className="font-semibold tracking-[0.28em] text-mute uppercase">
              Products of my own
            </p>
            <h2 className="mt-5 text-[clamp(2.4rem,5vw,4.4rem)] leading-[1.05] font-light tracking-[-0.03em]">
              Things I&rsquo;ve built
            </h2>
          </div>
          <a
            href={`https://github.com/Bikram-sharma`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-cream/70 transition-colors hover:text-cream"
          >
            More on GitHub <Arrow />
          </a>
        </div>

        <ul className="mt-12" onMouseLeave={() => setActive(null)}>
          {projects.map((project, index) => (
            <li key={project.title} data-reveal>
              <a
                href={project.href}
                target="_blank"
                rel="noreferrer"
                data-preview
                className="group block"
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                onBlur={() => setActive(null)}
              >
                <Row
                  index={index}
                  title={project.title}
                  copy={project.copy}
                  aside={
                    <Arrow className="h-6 w-6 text-cream transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                  }
                >
                  <div className="flex flex-wrap items-center gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/15 px-3 py-1 text-sm text-cream/80"
                      >
                        {tag}
                      </span>
                    ))}
                    <span className="ml-3 inline-flex items-center gap-2 text-sm text-mute">
                      <span className="h-2 w-2 rounded-full bg-[#4ade80]" />
                      {project.kind} · Live
                    </span>
                  </div>
                  <img
                    src={project.image}
                    alt=""
                    className="mt-4 aspect-[16/10] w-full rounded-2xl object-cover object-top md:hidden"
                  />
                </Row>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div
        ref={node}
        className="pointer-events-none fixed top-0 left-0 z-40 hidden md:block"
        aria-hidden="true"
      >
        <div
          className={`relative -translate-x-1/2 -translate-y-1/2 transition-[opacity,scale] duration-500 ${
            active === null ? "scale-75 opacity-0" : "scale-100 opacity-100"
          }`}
        >
          <div className="h-[230px] w-[360px] overflow-hidden rounded-2xl shadow-[0_30px_80px_rgba(0,0,0,0.6)]">
            {projects.map((project, index) => (
              <img
                key={project.title}
                src={project.image}
                alt=""
                className="absolute inset-0 h-full w-full rounded-2xl object-cover object-top transition-opacity duration-500"
                style={{ opacity: active === index ? 1 : 0 }}
              />
            ))}
          </div>
          <div className="absolute -right-10 -bottom-10 grid h-28 w-28 place-items-center rounded-full bg-accent text-center text-[15px] leading-tight font-semibold text-white">
            <span className="inline-flex items-center gap-2">
              Visit
              <br />
              site
              <Arrow className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
