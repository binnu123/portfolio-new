const services = [
  ["01", "Full Stack Development", "Application development using Laravel, Node.js, React, Next.js and Totara."],
  ["02", "REST & GraphQL APIs", "API design, integrations, web services, validation and secure authentication."],
  ["03", "Database Architecture", "Schema design and optimization with MySQL, PostgreSQL and MongoDB."],
  ["04", "Cloud & DevOps", "AWS integration, Docker, Nginx, PHP-FPM, cron and Linux environments."],
  ["05", "Security & IAM", "OIDC, Keycloak, RBAC, authorization flows, middleware and secure APIs."],
];

export const ServicesSection = () => (
  <section id="services">
    <div className="wrap">
      <div className="sec-head reveal">
        <p className="eyebrow">My Services</p>
        <h2>From interface to <em className="serif">infrastructure.</em></h2>
        <p className="sub">End-to-end product development — or the specific layer your team needs most.</p>
      </div>
      <div className="services">
        {services.map(([number, title, description]) => (
          <div className="service reveal" key={number}>
            <div className="s-top"><span className="s-num">{number}</span><span className="s-arr" aria-hidden="true">→</span></div>
            <h3>{title}</h3>
            <p>{description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
