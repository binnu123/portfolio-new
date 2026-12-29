import { Code2, Lightbulb, Rocket } from "lucide-react";

const education = [
  ["2015 – 2019", "Bachelor's Degree", "Vignana Bharathi Institute of Technology"],
  ["2013 – 2015", "Higher Secondary Certificate", "Sri Chaitanya Junior Kalasala"],
  ["2013", "Secondary School Certificate", "Blue Bells Model School"],
];

export const AboutSection = () => (
  <section id="about" className="dark-band">
    <div className="wrap">
      <div className="big-stat reveal">4+</div>
      <p className="big-stat-cap reveal">Years building production web applications</p>
      <div className="sec-head reveal" style={{ marginTop: 72 }}>
        <p className="eyebrow">About</p>
        <h2>Hello, I'm <em className="serif">Sampath.</em></h2>
        <p className="sub">Full Stack Developer based in Hyderabad, focused on Laravel, Totara/Moodle, APIs and scalable systems.</p>
      </div>
      <div className="about-copy reveal">
        <p>I'm a <strong>Full Stack Developer</strong> with 4+ years of experience building secure, scalable web applications. I specialize in PHP and Laravel, with hands-on experience in Node.js and React.js.</p>
        <p>I currently work on a healthcare continuing-education LMS, tracing workflows across <strong>Keycloak, PostgreSQL, GraphQL, custom plugins and Docker</strong> from login through regulatory reporting.</p>
      </div>
      <div className="traits">
        {[
          [Code2, "Full-Stack Expertise", "Laravel, Totara/Moodle, Node.js, React.js, REST APIs and modern frontend technologies."],
          [Lightbulb, "Systems Thinker", "Experienced across authentication, enrolment, reporting, databases and distributed services."],
          [Rocket, "Production Focused", "Comfortable tracing large codebases, fixing bugs, documenting flows and delivering reliable features."],
        ].map((item) => {
          const [Icon, title, description] = item;
          return (
            <article className="trait reveal" key={title as string}>
              <span className="glyph"><Icon size={21} /></span>
              <h3>{title as string}</h3>
              <p>{description as string}</p>
            </article>
          );
        })}
      </div>
      <div className="edu reveal" aria-label="Education">
        <h3 className="edu-title">Education</h3>
        {education.map(([period, degree, institution]) => (
          <div className="edu-row" key={degree}>
            <span className="years">{period}</span>
            <h4>{degree}</h4>
            <p>{institution}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
