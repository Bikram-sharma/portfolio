import { useEffect, useRef } from "react";
import { stats } from "../data";
import { SectionHeader, useReveal } from "./ui";

const statement = [
  ["I build software for people who just want it to work. That means sweating the details nobody notices until they break:", false],
  ["interfaces that feel right, services that hold up, and code the next person can actually read.", true],
];

const words = statement.flatMap(([text, bold]) => text.split(" ").map((word) => [word, bold]));

export default function About() {
  const root = useReveal();
  const paragraph = useRef(null);
  const photo = useRef(null);

  useEffect(() => {
    const spans = [...paragraph.current.querySelectorAll("span")];
    const onScroll = () => {
      const rect = paragraph.current.getBoundingClientRect();
      const start = window.innerHeight * 0.85;
      const end = window.innerHeight * 0.3;
      const progress = Math.min(1, Math.max(0, (start - rect.top) / (start - end + rect.height * 0.6)));
      const lit = progress * spans.length;
      spans.forEach((span, index) => {
        span.style.opacity = String(Math.min(1, Math.max(0.14, lit - index + 0.14)));
      });

      const photoRect = photo.current.getBoundingClientRect();
      const shift = (photoRect.top + photoRect.height / 2 - window.innerHeight / 2) / window.innerHeight;
      photo.current.style.transform = `translate3d(0, ${shift * -40}px, 0)`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section id="about" ref={root} className="relative bg-paper px-6 pt-28 pb-24 text-ink md:px-12 md:pt-36 md:pb-32">
      <div className="mx-auto max-w-[1400px]">
        <SectionHeader index="01" title="About me" aside="Thimphu, Bhutan · working worldwide" light />

        <p
          ref={paragraph}
          className="mt-20 max-w-6xl text-[clamp(2rem,4.6vw,4.1rem)] leading-[1.12] font-light tracking-[-0.025em] md:mt-28"
        >
          {words.map(([word, bold], index) => (
            <span
              key={index}
              className={`transition-opacity duration-200 ${bold ? "font-display font-extrabold tracking-[-0.03em]" : ""}`}
              style={{ opacity: 0.14 }}
            >
              {word}{" "}
            </span>
          ))}
        </p>

        <div className="mt-24 grid items-end gap-16 md:mt-32 md:grid-cols-12">
          <div className="md:col-span-5">
            <div data-reveal className="relative mx-auto aspect-[3/4] w-full max-w-md overflow-hidden rounded-[2rem] bg-ink">
              <div className="grain absolute inset-0" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(242,240,234,0.13),transparent_62%)]" />
              <img
                ref={photo}
                src="/images/bikram.png"
                alt="Bikram Sharma in a grey suit"
                className="absolute top-[6%] left-1/2 h-[80%] w-auto max-w-none -translate-x-1/2 brightness-90 contrast-125 grayscale will-change-transform"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink via-ink/60 to-transparent" />
              <div className="absolute inset-x-5 bottom-5 flex items-center justify-between rounded-full bg-white/10 px-5 py-3 text-sm text-cream backdrop-blur-md">
                <span className="font-medium">Bikram Sharma</span>
                <span className="inline-flex items-center gap-2 text-cream/75">
                  <span className="animate-pulse-dot h-2 w-2 rounded-full bg-[#4ade80]" />
                  Open to work
                </span>
              </div>
            </div>
          </div>

          <div className="md:col-span-7">
            <div className="grid gap-8 text-lg leading-relaxed text-ink/70 md:grid-cols-2">
              <p data-reveal>
                I&rsquo;m a full-stack software engineer at T3 Cloud, working on the Conchie product suite:
                live assessment platforms used by leaders and organisations around the world.
              </p>
              <p data-reveal style={{ "--delay": "120ms" }}>
                I like dynamic teams that ship carefully. Give me a client requirement and I&rsquo;ll turn it
                into a reliable feature, from the Next.js page down to the Phoenix service behind it.
              </p>
            </div>

            <ul className="mt-14 grid grid-cols-2 border-t border-ink/15">
              {stats.map(([value, label], index) => (
                <li
                  key={value}
                  data-reveal
                  style={{ "--delay": `${index * 90}ms` }}
                  className={`border-b border-ink/15 py-7 ${index % 2 === 0 ? "pr-6" : "border-l pl-6"}`}
                >
                  <p className="font-display text-[clamp(2.2rem,4vw,3.4rem)] leading-none font-extrabold tracking-[-0.03em]">{value}</p>
                  <p className="mt-3 text-ink/60">{label}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
