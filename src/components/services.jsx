import { services } from "../data";
import { skillIcons } from "../skill-icons";
import { SectionHeader, useReveal } from "./ui";

export default function Services() {
  const root = useReveal();

  return (
    <section id="services" ref={root} className="relative bg-paper pb-28 text-ink md:pb-36">
      <div className="mx-auto max-w-[calc(1400px+6rem)] px-6 md:px-12">
        <SectionHeader index="02" title="What I do" aside="Usually on the same project" light />

        <h2 data-reveal className="mt-20 max-w-4xl text-[clamp(2rem,4vw,3.4rem)] leading-[1.1] font-light tracking-[-0.025em] md:mt-28">
          From the first component to the last database query.
        </h2>

        <ul className="mt-16 grid gap-x-12 md:grid-cols-2">
          {services.map((service, index) => (
            <li
              key={service.title}
              data-reveal
              style={{ "--delay": `${(index % 2) * 120}ms` }}
              className="group border-t border-ink/15 pt-7 pb-14"
            >
              <p className="text-ink/55 tabular-nums">0{index + 1}</p>
              <h3 className="mt-5 font-display text-[clamp(2.4rem,4.6vw,3.8rem)] leading-none font-extrabold tracking-[-0.035em] transition-transform duration-500 group-hover:translate-x-2">
                {service.title}
              </h3>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-ink/65">{service.copy}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-10 overflow-hidden border-y border-ink/15 py-7">
        <div className="animate-marquee flex w-max items-center gap-14 pr-14">
          {[...skillIcons, ...skillIcons].map(({ name, color, path }, index) => (
            <div key={`${name}-${index}`} style={{ "--brand": color }} className="group flex items-center gap-4">
              <svg viewBox="0 0 24 24" aria-hidden="true" className="h-8 w-8 fill-ink transition-colors duration-300 group-hover:fill-(--brand)">
                <path d={path} />
              </svg>
              <span className="text-2xl font-light whitespace-nowrap">{name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
