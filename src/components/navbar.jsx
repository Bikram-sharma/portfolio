import { useEffect, useState } from "react";
import { profile, sections } from "../data";
import { Arrow } from "./ui";

const links = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#contact", label: "Contact" },
];

function Dots() {
  return (
    <span className="inline-flex gap-1" aria-hidden="true">
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
    </span>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (event) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-6 text-white mix-blend-difference md:px-12">
        <nav className="mx-auto flex max-w-[1400px] items-center justify-between py-6 md:py-8">
          <a href="#top" className="pointer-events-auto inline-flex items-center gap-3 text-lg" aria-label="Bikram Sharma, back to the top">
            {profile.name}
            <Dots />
          </a>
          <div className="pointer-events-auto flex items-center gap-10">
            <ul className="hidden items-center gap-12 text-lg md:flex">
              {links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="opacity-85 transition-opacity hover:opacity-100">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              className="inline-flex items-center gap-4 rounded-full border border-white/40 px-6 py-3 text-lg transition-colors hover:border-white"
            >
              Menu
              <Dots />
            </button>
          </div>
        </nav>
      </header>

      <div
        className={`fixed inset-0 z-[80] flex flex-col bg-ink px-6 transition-[opacity,visibility] duration-500 md:px-12 ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
      >
        <div className="mx-auto flex w-full max-w-[1400px] items-center justify-between py-6 md:py-8">
          <span className="inline-flex items-center gap-3 text-lg">
            {profile.name}
            <span className="text-accent">
              <Dots />
            </span>
          </span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="rounded-full border border-white/40 px-6 py-3 text-lg transition-colors hover:border-white"
          >
            Close
          </button>
        </div>
        <div className="mx-auto grid w-full max-w-[1400px] flex-1 content-center gap-12 overflow-y-auto pb-12 md:grid-cols-[2fr_1fr]">
          <ul className="flex flex-col">
            {sections.slice(1).map((section, index) => (
              <li
                key={section.id}
                className="transition-[opacity,transform] duration-700"
                style={{
                  transitionDelay: open ? `${80 + index * 45}ms` : "0ms",
                  opacity: open ? 1 : 0,
                  transform: open ? "none" : "translateY(24px)",
                }}
              >
                <a
                  href={`#${section.id}`}
                  onClick={() => setOpen(false)}
                  className="group flex items-baseline gap-5 py-1.5 text-[clamp(2.2rem,5.5vw,4.4rem)] font-light leading-[1.05] tracking-[-0.02em] transition-colors hover:text-accent"
                >
                  <span className="font-sans text-sm text-mute tabular-nums">0{index + 1}</span>
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex flex-col justify-end gap-6 text-lg text-cream/75">
            <a href={`mailto:${profile.email}`} className="hover:text-cream">
              {profile.email}
            </a>
            <a href={profile.resume} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-cream">
              Resume <Arrow />
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-cream">
              GitHub <Arrow />
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
