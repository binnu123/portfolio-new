const groups = [
  ["Frontend", "Interfaces that are fast, responsive and modern.", ["React.js","Next.js","JavaScript","Vue (Totara Tui)","Mustache","Tailwind CSS"]],
  ["Backend", "APIs and server logic built to scale.", ["PHP (Laravel)","PHP (Totara/Moodle)","Node.js","Python","REST APIs","GraphQL","Web Scraping"]],
  ["Databases", "Relational and NoSQL data, modelled with care.", ["MySQL","PostgreSQL","MongoDB"]],
  ["Tools & Cloud", "Shipping and running products in production.", ["Git","Docker","Linux","Windows","Nginx","Memcached","Keycloak","AWS"]],
];

export const SkillsSection = () => (
  <section id="skills">
    <div className="wrap">
      <div className="sec-head reveal">
        <p className="eyebrow">Technical Skills</p>
        <h2>The <em className="serif">stack</em> I build with.</h2>
        <p className="sub">From interfaces to APIs to cloud deployment — the technologies behind enterprise systems.</p>
      </div>
      <div className="skill-groups">
        {groups.map(([title, description, skills]) => (
          <div className="skill-group reveal" key={title as string}>
            <h3>{title as string}</h3>
            <p>{description as string}</p>
            <div className="chips">
              {(skills as string[]).map((skill) => <span className="chip" key={skill}>{skill}</span>)}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
