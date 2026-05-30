import { useEffect, useRef, useState } from "react";

function NumberTicker({ from, to }) {
  const [value, setValue] = useState(from);
  const ref       = useRef(null);
  const animated  = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const easeOut = (t) => 1 - Math.pow(1 - t, 3);

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !animated.current) {
            animated.current = true;
            const duration = 1800;
            const start = performance.now();
            function step(now) {
              const p = Math.min((now - start) / duration, 1);
              setValue(Math.round(from + (to - from) * easeOut(p)));
              if (p < 1) requestAnimationFrame(step);
              else setValue(to);
            }
            requestAnimationFrame(step);
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [from, to]);

  return <span ref={ref}>{value}</span>;
}

export default function About() {
  return (
    <section id="about" className="section-pad">
      <div className="about-split">

        <div className="about-left">
          <div className="section-num">[01]</div>
          <span className="section-eyebrow">● About Section</span>
          <h2 className="about-heading">
            From Learning{" "}
            <span className="it line-shadow" data-text="to Building">
              to Building
            </span>
          </h2>
          <div className="section-num" style={{ marginTop: "8px" }}>— Profile</div>
        </div>

        <div className="about-right">
          <div className="about-body">
            <p>
              I got into tech the way most developers do — I couldn&apos;t stop
              asking how things worked. Every website I used made me want to look
              behind the screen. After my baccalauréat, I turned that curiosity
              into a <em>two-year web development program</em>, and never looked
              back.
            </p>
            <p>
              I didn&apos;t stop at the curriculum. I went deeper into computer
              science fundamentals — learned <strong>C</strong> to understand how
              code actually talks to a machine, studied how the web is architected
              at its core, and built real projects for real people along the way.
            </p>
            <p>
              Today I build full stack web applications — from the interface the
              user sees to the systems running underneath. I&apos;ve shipped{" "}
              <em>e-commerce platforms</em> and custom web systems, and now
              I&apos;m stepping into the professional market ready to collaborate,
              contribute, and grow.
            </p>
          </div>

          <div className="about-stats">
            <div>
              <div className="stat-num">
                <NumberTicker from={0} to={4} />
                <span style={{ color: "var(--accent)" }}>+</span>
              </div>
              <div className="stat-label">YEARS LEARNING</div>
            </div>
            <div>
              <div className="stat-num">
                <NumberTicker from={0} to={5} />
                <span style={{ color: "var(--accent)" }}>+</span>
              </div>
              <div className="stat-label">PROJECTS BUILT</div>
            </div>
            <div>
              <div className="stat-num">
                <NumberTicker from={0} to={100} />%
              </div>
              <div className="stat-label">READY TO SHIP</div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
