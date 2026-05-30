import { useEffect, useRef } from "react";

export default function Hero() {
  const titleRef = useRef(null);

  useEffect(() => {
    const title = titleRef.current;
    if (!title) return;

    function splitTextNode(node) {
      const text = node.textContent ?? "";
      const frag = document.createDocumentFragment();
      [...text].forEach((ch) => {
        if (ch === " " || ch === " ") {
          frag.appendChild(document.createTextNode(ch));
        } else {
          const span = document.createElement("span");
          span.className = "te-char";
          span.textContent = ch;
          frag.appendChild(span);
        }
      });
      node.parentNode?.replaceChild(frag, node);
    }

    function walk(el) {
      [...el.childNodes].forEach((n) => {
        if (n.nodeType === 3) splitTextNode(n);
        else if (n.nodeType === 1) walk(n);
      });
    }
    walk(title);

    const chars = title.querySelectorAll(".te-char");
    chars.forEach((c, i) => {
      c.style.transitionDelay = `${i * 55}ms`;
    });

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        chars.forEach((c) => c.classList.add("te-in"));
      });
    });
  }, []);

  return (
    <header className="hero" id="top">
      <iframe
        src="https://my.spline.design/parallaxinteractivewebsiteclassic-zefG7Q07XRHkhtGOj1Fwho3p/?v=2"
        frameBorder="0"
        width="100%"
        height="100%"
        className="hero-spline"
        title="3D background"
      />
      <div className="hero-darken" />
      <div className="hero-vignette" />
      <div className="hero-grain" />

      <div className="hero-content">
        <h1 className="hero-title" ref={titleRef}>
          <span>Full-stack</span>
          <span>
            <span className="it">developer</span>{" "}
            <span className="accent">&amp;</span>
          </span>
          <span style={{ marginTop: "10px" }}>builder.</span>
        </h1>

        <div className="hero-sub">
          <p className="hero-tagline">
            We build websites that convert and turn visitors into fans.
          </p>
          <div className="hero-cta-row">
            <a href="#work" className="hero-cta">
              <span className="hero-cta-dot" />
              View selected work
            </a>
            <a href="#contact" className="hero-cta-secondary">
              Let&apos;s work together <span>→</span>
            </a>
          </div>
        </div>
      </div>

      <div className="hero-scroll">scroll</div>
    </header>
  );
}
