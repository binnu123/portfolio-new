import { useState } from "react";

const projects = [
  {
    title: "Healthcare LMS",
    role: "Platform Developer",
    subtitle: "Totara Enterprise 19.1.5",
    description: "Continuing-education platform for licensed healthcare professionals, with custom enrolment, course completion and regulatory reporting.",
    tech: ["PHP", "Totara", "PostgreSQL", "Keycloak", "Docker"],
    roleFilter: "platform",
    visual: "v1",
  },
  {
    title: "Enterprise IAM",
    role: "Backend Developer",
    subtitle: "Identity and access systems",
    description: "Enterprise IAM capabilities covering authentication, authorization, middleware, RBAC and secure Laravel APIs.",
    tech: ["Laravel", "PHP", "MySQL", "PostgreSQL"],
    roleFilter: "backend",
    visual: "v2",
  },
  {
    title: "Auction & Trade APIs",
    role: "Backend Developer",
    subtitle: "Auction and B2B workflows",
    description: "REST and GraphQL services supporting auction systems, B2B trade flows, order management and React integrations.",
    tech: ["Laravel", "GraphQL", "React", "MongoDB"],
    roleFilter: "backend",
    visual: "v3",
  },
  {
    title: "Data Platforms",
    role: "Full Stack Developer",
    subtitle: "Database architecture",
    description: "Optimized MySQL, PostgreSQL and MongoDB models for transactional workloads, reporting and semi-structured data.",
    tech: ["PostgreSQL", "MySQL", "MongoDB", "AWS"],
    roleFilter: "platform",
    visual: "v4",
  },
];

export const ProjectsSection = () => {
  const [filter, setFilter] = useState("all");
  const shown = projects.filter((project) => filter === "all" || project.roleFilter === filter);

  const applyFilter = (value: string) => {
    if (value === filter) return;
    const update = () => setFilter(value);
    const root = document as Document & {
      startViewTransition?: (callback: () => void) => { finished: Promise<void> };
    };

    if (root.startViewTransition) {
      root.startViewTransition(update);
    } else {
      document.querySelectorAll("#projects .project").forEach((card) => {
        card.classList.add("filtering-out");
      });
      window.setTimeout(() => {
        update();
        window.requestAnimationFrame(() => {
          document.querySelectorAll("#projects .project").forEach((card) => {
            card.classList.remove("filtering-out");
            card.classList.add("filter-enter");
          });
          window.setTimeout(() => {
            document.querySelectorAll("#projects .project").forEach((card) => {
              card.classList.remove("filter-enter");
            });
          }, 500);
        });
      }, 220);
    }
  };

  return (
    <section id="projects">
      <div className="wrap">
        <div className="sec-head reveal">
          <p className="eyebrow">Professional Work</p>
          <h2>Systems built <em className="serif">to ship.</em></h2>
          <p className="sub">Enterprise platforms and production systems — from healthcare learning to identity and data.</p>
        </div>
        <div className="filters" role="group" aria-label="Filter work by role">
          {[
            ["all", "All Work"],
            ["platform", "Platform"],
            ["backend", "Backend"],
          ].map(([value, label]) => (
            <button key={value} className={`filter ${filter === value ? "on" : ""}`} onClick={() => applyFilter(value)}>
              {label}
            </button>
          ))}
        </div>
        <div className="projects">
          {shown.map((project, index) => (
            <article
              className="project"
              key={project.title}
              style={{ viewTransitionName: `project-${project.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}` }}
            >
              <div className={`p-visual ${project.visual}`}>
                <span className="idx">{String(index + 1).padStart(2, "0")}</span>
                <span className="p-name">{project.title}</span>
              </div>
              <div className="p-body">
                <p className="role-tag">{project.role}</p>
                <h3>{project.title}</h3>
                <p className="sub">{project.subtitle}</p>
                <p className="desc">{project.description}</p>
                <div className="tags">{project.tech.map((tech) => <span className="tag" key={tech}>{tech}</span>)}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
