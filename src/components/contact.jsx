import { useState } from "react";
import { profile } from "../data";
import { useClock } from "./clock";
import { Arrow, SectionHeader, useReveal } from "./ui";

const steps = [
  ["Tell me about your project", "By email or the form"],
  ["I reply within 24 hours", "From me, not an auto-reply"],
  ["We agree on a plan", "A clear scope and timeline, all over email"],
];

const field =
  "mt-2 w-full border-b border-white/20 bg-transparent py-3 text-lg text-cream outline-none transition-colors placeholder:text-white/25 focus:border-accent";

export default function Contact() {
  const root = useReveal();
  const [result, setResult] = useState("");
  const { time } = useClock(profile.timeZone, { hour: "2-digit", minute: "2-digit", hour12: true });

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending…");
    const formData = new FormData(event.target);
    formData.append("access_key", import.meta.env.VITE_ACCESS_KEY);

    try {
      const response = await fetch("https://api.web3forms.com/submit", { method: "POST", body: formData });
      const data = await response.json();
      if (data.success) {
        setResult("Message sent. I’ll get back to you soon.");
        event.target.reset();
      } else {
        setResult(data.message || "Something went wrong. Try again.");
      }
    } catch {
      setResult("Couldn’t send right now. Email me instead.");
    }
  };

  return (
    <section id="contact" ref={root} className="relative bg-ink px-6 pt-28 pb-10 md:px-12 md:pt-36">
      <div className="mx-auto max-w-[1400px]">
        <SectionHeader index="08" title="Contact" aside={`${profile.city}, BTT (UTC+6)`} />

        <div className="mt-20 grid gap-20 md:mt-28 md:grid-cols-2">
          <div>
            <h2 data-reveal className="font-display text-[clamp(3.4rem,8vw,7rem)] leading-[0.92] font-extrabold tracking-[-0.045em]">
              Let&rsquo;s build
              <br />
              <span className="font-sans font-light">something.</span>
            </h2>
            <p data-reveal className="mt-8 inline-flex items-center gap-3 text-lg text-cream/75">
              <span className="animate-pulse-dot h-2.5 w-2.5 rounded-full bg-[#4ade80]" />
              Open to new roles and projects
            </p>
            <ol className="mt-12">
              {steps.map(([title, note], index) => (
                <li key={title} data-reveal style={{ "--delay": `${index * 80}ms` }} className="flex gap-6 border-t border-white/12 py-6">
                  <span className="text-mute tabular-nums">0{index + 1}</span>
                  <div>
                    <p className="text-xl">{title}</p>
                    <p className="mt-1 text-mute">{note}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <form data-reveal onSubmit={onSubmit} className="flex flex-col gap-8 self-start rounded-[2rem] border border-white/12 bg-white/[0.03] p-8 md:p-10">
            <label className="block">
              <span className="text-sm tracking-[0.22em] text-mute uppercase">Name</span>
              <input type="text" name="name" required autoComplete="name" className={field} placeholder="Your name" />
            </label>
            <label className="block">
              <span className="text-sm tracking-[0.22em] text-mute uppercase">Email</span>
              <input type="email" name="email" required autoComplete="email" className={field} placeholder="you@email.com" />
            </label>
            <label className="block">
              <span className="text-sm tracking-[0.22em] text-mute uppercase">Message</span>
              <textarea name="message" required rows={4} className={`${field} resize-none`} placeholder="What should we make?" />
            </label>
            <div className="flex flex-wrap items-center gap-5">
              <button type="submit" className="rounded-full bg-accent px-7 py-3.5 text-lg font-medium text-white transition-transform hover:scale-[1.04]">
                Send message
              </button>
              {result && <p className="text-cream/75">{result}</p>}
            </div>
          </form>
        </div>

        <div data-reveal className="mt-20 flex flex-wrap gap-4">
          <a href={`mailto:${profile.email}`} className="rounded-full border border-white/20 px-8 py-4 text-lg transition-colors hover:border-cream hover:bg-cream hover:text-ink">
            {profile.email}
          </a>
        </div>

        <footer className="mt-24 grid gap-10 border-t border-white/12 pt-10 text-cream/75 sm:grid-cols-2 md:grid-cols-4">
          <div>
            <p className="tracking-[0.18em] text-mute uppercase">Version</p>
            <p className="mt-4">{new Date().getFullYear()} © Edition</p>
          </div>
          <div>
            <p className="tracking-[0.18em] text-mute uppercase">Local time</p>
            <p className="mt-4 tabular-nums">{time.toUpperCase()} BTT</p>
          </div>
          <div>
            <p className="tracking-[0.18em] text-mute uppercase">Elsewhere</p>
            <ul className="mt-4 grid gap-2">
              <li>
                <a href={profile.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-cream">
                  GitHub <Arrow className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a href={profile.resume} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-cream">
                  Resume <Arrow className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>
          <div className="md:text-right">
            <p className="tracking-[0.18em] text-mute uppercase">Made in Bhutan</p>
            <a href="#top" className="mt-4 inline-flex items-center gap-2 hover:text-cream">
              Back to top
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M12 19V5M6 11l6-6 6 6" />
              </svg>
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
