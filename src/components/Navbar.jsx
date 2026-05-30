import { useEffect, useState } from "react";
import Text3DFlip from "./Text3DFlip";
import StaggeredMenu from "./StaggeredMenu";

const NAV_LINKS = [
  { href: "#about",      label: "About"      },
  { href: "#experience", label: "Experience" },
  { href: "#work",       label: "Projects"   },
  { href: "#stack",      label: "Skills"     },
  { href: "#contact",    label: "Contact"    },
];

const STAGGER_ITEMS = NAV_LINKS.map((l) => ({
  label: l.label,
  link: l.href,
  ariaLabel: `Go to ${l.label}`,
}));

const STAGGER_SOCIALS = [
  { label: "GitHub",   link: "https://github.com/00HAMZA" },
  { label: "LinkedIn", link: "#" },
  { label: "Twitter",  link: "#" },
];

function NavLink({ href, label, onClick }) {
  return (
    <a href={href} onClick={onClick}>
      <Text3DFlip
        rotateDirection="top"
        staggerDuration={0.03}
        staggerFrom="first"
      >
        {label}
      </Text3DFlip>
    </a>
  );
}

export default function Navbar() {
  const [time, setTime] = useState("");

  useEffect(() => {
    function tick() {
      const d = new Date();
      const hh = String(d.getUTCHours()).padStart(2, "0");
      const mm = String(d.getUTCMinutes()).padStart(2, "0");
      const ss = String(d.getUTCSeconds()).padStart(2, "0");
      setTime(`${hh}:${mm}:${ss} UTC`);
    }
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  function handleLogoClick(e) {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <>
      <nav className="nav">
        <a href="#top" className="nav-logo" onClick={handleLogoClick}>
          HAMZA&nbsp;HASNI&nbsp;/&nbsp;FS-DEV
        </a>

        <div className="nav-links">
          {NAV_LINKS.map((l) => (
            <NavLink key={l.href} href={l.href} label={l.label} />
          ))}
        </div>

        <div className="nav-time">{time}</div>
      </nav>

      {/* Mobile (≤600px): StaggeredMenu replaces the hamburger + slide-down menu */}
      <StaggeredMenu
        position="right"
        items={STAGGER_ITEMS}
        socialItems={STAGGER_SOCIALS}
        displaySocials
        displayItemNumbering
        colors={["#1a1a1f", "#23202b"]}
        accentColor="#d4ff3a"
        menuButtonColor="#fff"
        openMenuButtonColor="#d4ff3a"
        changeMenuColorOnOpen
        onMenuOpen={() => { document.body.style.overflow = "hidden"; }}
        onMenuClose={() => { document.body.style.overflow = ""; }}
      />
    </>
  );
}
