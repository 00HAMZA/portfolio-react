import { useEffect, useRef, useState } from "react";

function AnimChar({ ch, delay, visible }) {
  return (
    <span
      className={`ta-char${visible ? " ta-in" : ""}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {ch}
    </span>
  );
}

function AnimLine({ text, startIdx, visible, wrapClass }) {
  let charIdx = startIdx;
  const nodes = [];
  [...text].forEach((ch, i) => {
    if (ch === " ") {
      nodes.push(<span key={`sp-${i}`}> </span>);
    } else {
      const idx = charIdx++;
      nodes.push(
        <AnimChar key={idx} ch={ch} delay={idx * 35} visible={visible} />
      );
    }
  });
  if (wrapClass) return <span className={wrapClass}>{nodes}</span>;
  return <>{nodes}</>;
}

export default function Contact() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setVisible(true);
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="contact" className="contact-wrap" ref={sectionRef}>
      <h2 className="contact-huge">
        <AnimLine text="Let's" startIdx={0}  visible={visible} />
        <br />
        <AnimLine text="build" startIdx={5}  visible={visible} wrapClass="it" />
        {" "}
        <AnimLine text="something" startIdx={10} visible={visible} wrapClass="smaller" />
        <br />
        <AnimLine text="together." startIdx={19} visible={visible} wrapClass="accent" />
      </h2>

      <a href="mailto:hamzalawi3@gmail.com" className="contact-email">
        hamzalawi3@gmail.com
        <span className="contact-email-arrow">↗</span>
      </a>

      <div className="contact-grid">
        <div className="contact-col">
          <div className="contact-col-title">Email</div>
          <a href="mailto:hamzalawi3@gmail.com">hamzalawi3@gmail.com</a>
          <a href="mailto:hamzahasni006@gmail.com">hamzahasni006@gmail.com</a>
        </div>
        <div className="contact-col">
          <div className="contact-col-title">Social</div>
          <a href="#">GitHub ↗</a>
          <a href="#">LinkedIn ↗</a>
          <a href="#">Twitter / X ↗</a>
          <a href="#">Read.cv ↗</a>
        </div>
        <div className="contact-col">
          <div className="contact-col-title">Location</div>
          <p>Rabat, Morocco</p>
          <p>Working remotely · GMT+1</p>
        </div>
        <div className="contact-col">
          <div className="contact-col-title">Availability</div>
          <p>Open to project work</p>
          <p>Starting Q3 2026</p>
          <p>Long-term contracts preferred</p>
        </div>
      </div>
    </section>
  );
}
