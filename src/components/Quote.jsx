export default function Quote() {
  return (
    <section>
      <div className="quote-wrap">
        <div className="quote-mark">&ldquo;</div>
        <p className="quote">
          The best <span className="it">software</span> feels less like a feature
          list<br />
          and more like someone <span className="it">paying attention</span>.
        </p>
        <div className="quote-by">— Personal manifesto, somewhere on a sticky note</div>
      </div>
    </section>
  );
}
