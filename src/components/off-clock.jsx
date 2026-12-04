import { interests, languages } from "../data";
import { SectionHeader, useReveal } from "./ui";

export default function OffClock() {
  const root = useReveal();

  return (
    <section id="off-clock" ref={root} className="relative bg-ink px-6 py-28 md:px-12 md:py-36">
      <div className="mx-auto max-w-[1400px]">
        <SectionHeader index="07" title="Off the clock" aside="Books, travel and new tech" />

        <h2 data-reveal className="mt-20 text-[clamp(2.4rem,5vw,4.4rem)] leading-[1.05] font-light tracking-[-0.03em] md:mt-28">
          After hours
        </h2>

        <div className="mt-14 grid gap-16 md:grid-cols-[1.4fr_1fr]">
          <div>
            <p data-reveal className="text-mute">What I&rsquo;m into</p>
            <ul className="mt-6">
              {interests.map(([name, note], index) => (
                <li
                  key={name}
                  data-reveal
                  style={{ "--delay": `${index * 70}ms` }}
                  className="group flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-t border-white/12 py-7"
                >
                  <span className="font-display text-[clamp(2rem,4vw,3.2rem)] leading-none font-extrabold tracking-[-0.03em] transition-colors group-hover:text-accent">
                    {name}
                  </span>
                  <span className="text-lg text-mute">{note}</span>
                </li>
              ))}
            </ul>
          </div>

          <div data-reveal className="self-start rounded-[2rem] border border-white/12 bg-white/[0.03] p-8 md:p-10">
            <p className="text-mute">I speak</p>
            <ul className="mt-6 flex flex-wrap gap-3">
              {languages.map((language) => (
                <li key={language} className="rounded-full border border-white/20 px-5 py-2.5 text-xl">
                  {language}
                </li>
              ))}
            </ul>
            <p className="mt-10 text-lg leading-relaxed text-cream/60">
              Handy for working with teams across Bhutan, India and Nepal, and with clients anywhere else.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
