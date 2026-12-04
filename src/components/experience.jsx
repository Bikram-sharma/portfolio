import { history, profile } from "../data";
import { Arrow, SectionHeader, useReveal } from "./ui";

export default function Experience() {
  const root = useReveal();

  return (
    <section id="experience" ref={root} className="relative bg-ink px-6 pb-28 md:px-12 md:pb-36">
      <div className="mx-auto max-w-[1400px]">
        <SectionHeader index="04" title="Experience" aside="Since 2020" />

        <p data-reveal className="mt-20 max-w-6xl text-[clamp(2.2rem,5.2vw,4.6rem)] leading-[1.1] font-light tracking-[-0.03em] md:mt-28">
          From laying out <strong className="font-display font-extrabold">23 km</strong> of road in Samtse to shipping{" "}
          <strong className="font-display font-extrabold">Next.js</strong> and{" "}
          <strong className="font-display font-extrabold">Phoenix</strong> features for international clients.
        </p>
        <p data-reveal className="mt-8 text-xl text-cream/55">Same habit, new tools: measure, check, then build.</p>
        <a
          data-reveal
          href={profile.resume}
          target="_blank"
          rel="noreferrer"
          className="mt-10 inline-flex items-center gap-2 text-cream/75 transition-colors hover:text-cream"
        >
          Full resume <Arrow />
        </a>

        <div data-reveal className="mt-24 flex items-center gap-5 text-sm text-mute">
          <span>2013</span>
          <div className="relative h-px flex-1 bg-white/15">
            <div className="absolute inset-y-0 left-0 w-full origin-left bg-gradient-to-r from-white/10 via-white/50 to-accent" />
            <span className="absolute top-1/2 right-0 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-accent" />
          </div>
          <span className="text-cream">Now</span>
        </div>

        <p data-reveal className="mt-16 font-semibold tracking-[0.28em] text-mute uppercase">History</p>
        <ol className="mt-6">
          {[...history].reverse().map((item, index) => (
            <li
              key={item.role}
              data-reveal
              style={{ "--delay": `${index * 60}ms` }}
              className="group grid gap-4 border-t border-white/12 py-9 md:grid-cols-[180px_1fr_auto] md:gap-10"
            >
              <p className="flex items-center gap-3 text-lg text-cream/60 tabular-nums">
                {item.year}
                {item.now && (
                  <span className="inline-flex items-center gap-2 rounded-full bg-accent/20 px-3 py-0.5 text-sm text-[#a5a5ff]">
                    <span className="animate-pulse-dot h-1.5 w-1.5 rounded-full bg-[#a5a5ff]" />
                    Now
                  </span>
                )}
              </p>
              <div>
                <h3 className="text-[clamp(1.6rem,3vw,2.4rem)] leading-tight font-medium tracking-[-0.02em] transition-transform duration-500 group-hover:translate-x-2">
                  {item.role}
                </h3>
                <p className="mt-2 text-lg text-mute">{item.org}</p>
                {item.points && (
                  <ul className="mt-5 grid gap-2 text-cream/65">
                    {item.points.map((point) => (
                      <li key={point} className="flex gap-3">
                        <span className="mt-2.5 h-1 w-3 shrink-0 bg-accent" />
                        {point}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <p className="text-mute md:text-right">{item.span}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
