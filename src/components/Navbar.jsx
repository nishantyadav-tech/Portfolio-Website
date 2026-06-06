// ============================================================
//  Navbar.jsx  –  Fixed top navigation bar
// ============================================================
import { useEffect, useState } from "react";

const links = [
  { href: "#about",          label: "About" },
  { href: "#skills",         label: "Skills" },
  { href: "#projects",       label: "Projects" },
  { href: "#achievements",   label: "Achievements" },
  { href: "#education",      label: "Education" },
  { href: "#leadership",     label: "Leadership" },
  { href: "#certifications", label: "Certifications" },
  { href: "#contact",        label: "Contact" },
];

// Ordered list of all tracked IDs (top-level sections + sub-sections)
// Must be in the same vertical order they appear on the page
const TRACKED_IDS = [
  "about",
  "skills",
  "projects",
  "achievements",
  "education",
  "leadership",
  "certifications",
  "contact",
];

export default function Navbar() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const offset = 140; // navbar height + buffer
      let current = "";

      // Walk top-to-bottom; keep updating current as long as
      // the element's top edge has scrolled above the trigger line.
      // The last one that qualifies wins — which is exactly the
      // section currently visible near the top of the viewport.
      for (const id of TRACKED_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= offset) {
          current = id;
        }
      }

      setActive(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="navbar">
      <a href="#hero" className="nav-logo">
        NY<span>.</span>
      </a>
      <ul className="nav-links">
        {links.map(({ href, label }) => (
          <li key={href}>
            <a
              href={href}
              className={active === href.slice(1) ? "active" : ""}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
