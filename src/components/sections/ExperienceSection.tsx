type Position = {
  period: string;
  company: string;
  location: string;
  role: string;
  summary: string;
  highlights: string[];
  skills: string[];
};

const positions: Position[] = [
  {
    period: "06/2026 – Present",
    company: "PalTech (pal.tech)",
    location: "Hyderabad",
    role: "Software Developer",
    summary: "Developing and maintaining a continuing-education LMS for licensed healthcare professionals on Totara Enterprise 19.1.5.",
    highlights: [
      "Extend custom plugins using XMLDB schema and upgrade steps, Totara ORM, Moodle web services, GraphQL, Mustache, AMD, and Vue (Tui).",
      "Trace end-to-end flows spanning Keycloak OIDC login, subscription enrolment, course completion, CE credit calculation, and regulatory reporting.",
      "Investigate issues across a large Totara codebase and 21 custom plugins; document functional flows and write end-to-end test plans with QA.",
      "Worked on the company's website using WordPress, React.js, and Astro.",
    ],
    skills: ["PHP", "Totara", "PostgreSQL", "GraphQL", "Keycloak", "Docker", "WordPress", "React.js", "Astro"],
  },
  {
    period: "07/2024 – 02/2026",
    company: "Enspirit Technologies Service Pvt. Ltd.",
    location: "Hyderabad",
    role: "Associate Software Developer",
    summary: "Built and maintained backend APIs for enterprise and startup platforms, integrating Laravel services with React.js applications.",
    highlights: [
      "Developed REST and GraphQL APIs for auction systems, B2B trade workflows, and order management.",
      "Implemented authentication, authorization, and role-based access control for multi-tenant applications.",
      "Designed and optimized MySQL, PostgreSQL, and MongoDB databases, and integrated Laravel applications with AWS services.",
    ],
    skills: ["Laravel", "PHP", "Node.js", "React.js", "REST", "GraphQL", "MySQL", "AWS"],
  },
  {
    period: "12/2021 – 06/2024",
    company: "Enterpi Software Solutions Pvt. Ltd.",
    location: "Hyderabad",
    role: "Junior Software Developer",
    summary: "Worked on backend development for enterprise Identity and Access Management systems.",
    highlights: [
      "Designed Laravel REST APIs following MVC architecture and optimized PostgreSQL and MySQL queries.",
      "Implemented middleware, request validation, and secure authentication mechanisms.",
      "Improved stability through bug fixing, unit testing, and code reviews in collaboration with QA, frontend, and DevOps teams.",
    ],
    skills: ["PHP", "Laravel", "PostgreSQL", "MySQL", "REST APIs", "IAM"],
  },
];

export const ExperienceSection = () => (
  <section id="experience">
    <div className="wrap">
      <div className="sec-head reveal experience-heading">
        <p className="eyebrow">Work Experience</p>
        <h2>Where I've <em className="serif">worked.</em></h2>
        <p className="sub">From enterprise identity systems to healthcare learning platforms and production APIs.</p>
      </div>
      <div className="experience-list">
        {positions.map((position) => (
          <article className="experience-row reveal" key={position.company}>
            <div className="experience-meta">
              <span className="experience-period">{position.period}</span>
              <span className="experience-company">{position.company}</span>
              <span className="experience-location">{position.location}</span>
            </div>
            <div className="experience-detail">
              <h3>{position.role}</h3>
              <p className="experience-summary">{position.summary}</p>
              <ul className="experience-highlights">
                {position.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
              <div className="experience-skills" aria-label="Technologies used">
                {position.skills.map((skill) => <span className="experience-skill" key={skill}>{skill}</span>)}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);
