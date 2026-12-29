export const HeroSection = () => {
  return (
    <div className="hero">
      <div className="wrap">
        <p className="hero-eyebrow hero-in">
          <strong>Sampath Kumar Domakonda</strong> — Full Stack Developer, India
        </p>
        <h1 className="hero-in" style={{ "--d": "100ms" } as React.CSSProperties}>
          From idea to production, <span className="serif">full stack.</span>
        </h1>
        <p className="role hero-in" style={{ "--d": "220ms" } as React.CSSProperties}>
          Building secure, scalable web applications with PHP/Laravel, Totara/Moodle,
          React, REST and GraphQL APIs.
        </p>
        <div className="hero-cta hero-in" style={{ "--d": "340ms" } as React.CSSProperties}>
          <a className="btn" href="#projects">View Projects</a>
          <a className="text-link" href="#contact">Contact Me <span aria-hidden="true">→</span></a>
        </div>
        <p className="hero-note hero-in" style={{ "--d": "440ms" } as React.CSSProperties}>
          <span className="dot" aria-hidden="true"></span>Available for opportunities ·{" "}
          <a href="https://github.com/binnu123" target="_blank" rel="noopener noreferrer">GitHub</a> ·{" "}
          <a href="https://www.linkedin.com/in/sampath-kumar-domakonda/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </p>

        <div className="report hero-in" style={{ "--d": "540ms" } as React.CSSProperties} aria-label="Developer profile summary">
          <div className="report-head">
            <b>Profile Report</b>
            <span>Sampath Kumar Domakonda · India</span>
          </div>
          <div className="report-row"><span className="lbl">Years of experience</span><span className="val">4+</span></div>
          <div className="report-row"><span className="lbl">Custom Totara plugins</span><span className="val">21</span></div>
          <div className="report-row"><span className="lbl">PostgreSQL tables</span><span className="val">983</span></div>
          <div className="report-row"><span className="lbl">Open to work</span><span className="badge">Yes</span></div>
          <div className="report-foot">
            <span>Laravel</span><span>Totara / Moodle</span><span>React</span><span>PostgreSQL</span><span>Docker</span>
          </div>
        </div>
      </div>
    </div>
  );
};
