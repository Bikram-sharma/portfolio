import { useEffect, useState } from "react";
import { sections } from "../data";

export default function SideRail() {
  const [active, setActive] = useState("top");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach(({ id }) => {
      const node = document.getElementById(id);
      if (node) observer.observe(node);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <nav aria-label="Sections" className="fixed top-1/2 right-0 z-40 hidden -translate-y-1/2 text-white mix-blend-difference lg:block">
      <ul className="flex flex-col items-end gap-5 pr-4">
        {sections.map(({ id, label }) => {
          const current = id === active;
          return (
            <li key={id}>
              <a href={`#${id}`} className="group flex items-center justify-end gap-3" aria-label={label} aria-current={current ? "true" : undefined}>
                <span className="text-xs opacity-0 transition-opacity group-hover:opacity-80">{label}</span>
                <span className={`block h-px bg-current transition-all duration-500 ${current ? "w-10 opacity-100" : "w-5 opacity-40 group-hover:opacity-80"}`} />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
