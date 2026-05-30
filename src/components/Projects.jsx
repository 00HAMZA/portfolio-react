const GithubIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.04-.02-2.05-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.74.08-.73.08-.73 1.21.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5.99.11-.77.42-1.3.76-1.6-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.01 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.87.12 3.17.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.49 5.92.43.37.82 1.1.82 2.22 0 1.6-.02 2.89-.02 3.29 0 .32.22.7.83.58A12 12 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
  </svg>
);

const PROJECTS = [
  {
    num:        "01 / Project",
    badge:      "Personal",
    badgeClass: "personal",
    title:      "Weather App",
    desc:       "My first real JavaScript project. Built to master the fundamentals — DOM manipulation, API calls, async logic, and dynamic UI updates. Simple concept, deep learning.",
    tags:       ["JavaScript", "REST API", "DOM", "OpenWeather API", "CSS"],
    demo:       "#",
    github:     "https://github.com/00HAMZA/wheather-app",
  },
  {
    num:        "02 / Project",
    badge:      "Practice",
    badgeClass: "practice",
    title:      "Chatbot Landing Page",
    desc:       "A modern landing page built with React to practice component architecture, props, state management, and responsive layout. Focused on clean UI and smooth structure.",
    tags:       ["React", "JSX", "Components", "Tailwind CSS", "Responsive"],
    demo:       "#",
    github:     "https://github.com/00HAMZA/AI-app-chatbot",
  },
  {
    num:        "03 / Project",
    badge:      "Client",
    badgeClass: "client",
    title:      "Perfume E-commerce Website",
    desc:       "A real client project. Built a full e-commerce experience for a perfume brand using React — product listing, cart, and a clean UI that reflects the brand's identity.",
    tags:       ["React", "E-commerce", "Client Work", "UI Design", "JavaScript"],
    demo:       "#",
    github:     "https://github.com/00HAMZA/parfume",
  },
];

export default function Projects() {
  return (
    <section id="work" className="section-pad">
      <div className="section-head">
        <div className="section-num">[03]</div>
        <div className="section-title-block">
          <span className="section-eyebrow">● Projects</span>
          <h2 className="section-title">
            Selected <span className="it">work</span>
          </h2>
        </div>
        <div className="section-num">2022 — 2026</div>
      </div>

      <div className="projects-grid">
        {PROJECTS.map((p) => (
          <article className="pcard" key={p.num}>
            <span className={`pcard-badge ${p.badgeClass}`}>{p.badge}</span>
            <div className="pcard-num">{p.num}</div>
            <h3 className="pcard-title">{p.title}</h3>
            <p className="pcard-desc">{p.desc}</p>
            <div className="pcard-tags">
              {p.tags.map((t) => (
                <span className="pcard-tag" key={t}>{t}</span>
              ))}
            </div>
            <div className="pcard-actions">
              <a href={p.demo} className="pcard-btn primary" target="_blank" rel="noopener noreferrer">
                Live Demo <span>↗</span>
              </a>
              <a href={p.github} className="pcard-btn ghost" target="_blank" rel="noopener noreferrer">
                <GithubIcon /> GitHub
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
