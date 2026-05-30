import { useEffect, useRef } from "react";

function renderAmp(text) {
  const parts = text.split(" & ");
  return parts.flatMap((part, i) =>
    i < parts.length - 1
      ? [part, " ", <span key={i} className="accent">&amp;</span>, " "]
      : [part]
  );
}

const JOBS = [
  {
    title:   "Web Development Student",
    company: "Faculty of Web Development",
    period:  "2022 → 2024",
    location:"Morocco",
    tags: [
      { label: "HTML",            cls: "tag-violet" },
      { label: "CSS",             cls: "tag-cyan"   },
      { label: "JavaScript",      cls: "tag-emerald"},
      { label: "PHP",             cls: "tag-amber"  },
      { label: "Web Fundamentals",cls: "tag-rose"   },
      { label: "UI/UX Basics",    cls: "tag-violet" },
    ],
    bullets: [
      "Studied how websites are architected, built, and deployed from the ground up — frontend to backend.",
      "Completed hands-on projects covering responsive design, server-side logic, and database fundamentals.",
      "Built the foundation that would later push me to go deeper into computer science independently.",
    ],
  },
  {
    title:   "Independent Developer — CS & Web Fundamentals",
    company: "Self-Driven",
    period:  "2024 → 2025",
    location:"Remote / Morocco",
    tags: [
      { label: "C",                cls: "tag-violet" },
      { label: "Computer Science", cls: "tag-cyan"   },
      { label: "Algorithms",       cls: "tag-emerald"},
      { label: "Data Structures",  cls: "tag-amber"  },
      { label: "Web Architecture", cls: "tag-rose"   },
      { label: "Systems Thinking", cls: "tag-violet" },
    ],
    bullets: [
      "Studied C to understand how a computer processes and executes code at the hardware level — going well beyond what the web curriculum covered.",
      "Learned core computer science concepts — memory management, algorithms, and data structures — that most self-taught developers skip entirely.",
      "Rebuilt my understanding of how the web works at its core — HTTP, APIs, client-server architecture, and how systems communicate.",
      "Applied everything by building small systems and tools independently, without guidance or curriculum.",
    ],
  },
  {
    title:   "Freelance Full Stack Developer",
    company: "Independent / Local Clients",
    period:  "2025 → Present",
    location:"Morocco",
    tags: [
      { label: "React",              cls: "tag-violet" },
      { label: "Node.js",            cls: "tag-cyan"   },
      { label: "MySQL",              cls: "tag-emerald"},
      { label: "E-commerce",         cls: "tag-amber"  },
      { label: "Custom Web Systems", cls: "tag-rose"   },
      { label: "Client Work",        cls: "tag-violet" },
    ],
    bullets: [
      "Built and deployed e-commerce websites for clients in my network — handling everything from UI design to backend logic and database setup.",
      "Developed custom web systems tailored to specific client needs — real requirements, real deadlines, real feedback.",
      "Managed full project lifecycle independently — from client brief to final delivery — building both technical and communication skills.",
      "Each project reinforced one belief: understanding the full stack makes you a better developer at every layer.",
    ],
  },
];

function ExpBlock({ job }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in-view");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.18 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <article className="exp-block" ref={ref}>
      <span className="exp-dot" />
      <div className="exp-head">
        <div className="exp-title-group">
          <h3 className="exp-title">{renderAmp(job.title)}</h3>
          <div className="exp-company">{job.company}</div>
        </div>
        <div className="exp-meta">
          <div className="exp-period-pill">{job.period}</div>
          <div>{job.location}</div>
        </div>
      </div>
      <div className="exp-tags">
        {job.tags.map((t) => (
          <span className={`exp-tag ${t.cls}`} key={t.label}>{t.label}</span>
        ))}
      </div>
      <ul className="exp-bullets">
        {job.bullets.map((b, i) => (
          <li key={i}>{b}</li>
        ))}
      </ul>
    </article>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="exp-wrap section-pad">
      <div className="section-head" style={{ maxWidth: "1000px", margin: "0 auto 80px" }}>
        <div className="section-num">[04]</div>
        <div className="section-title-block">
          <span className="section-eyebrow">● Experiences</span>
          <h2 className="section-title">
            Career <span className="it">log</span>
          </h2>
        </div>
        <div className="section-num">— Timeline</div>
      </div>

      <div className="exp-timeline">
        {JOBS.map((job) => (
          <ExpBlock key={job.title} job={job} />
        ))}
      </div>
    </section>
  );
}
