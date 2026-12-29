import { Navbar } from '@/components/layout/Navbar';
import { HeroSection } from '@/components/sections/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { SkillsSection } from '@/components/sections/SkillsSection';
import { useEffect } from 'react';
import { ExperienceSection } from '@/components/sections/ExperienceSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { Footer } from '@/components/layout/Footer';

const Index = () => {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    const reveals = Array.from(document.querySelectorAll(".reveal"));
    const staggerGroups = [
      ".traits",
      ".experience-list",
      ".projects",
      ".services",
      ".contact-grid",
      ".skill-groups",
    ];
    staggerGroups.forEach((selector) => {
      document.querySelectorAll(`${selector} .reveal`).forEach((element, index) => {
        (element as HTMLElement).style.setProperty("--d", `${Math.min(index, 5) * 75}ms`);
      });
    });
    reveals.forEach((element) => observer.observe(element));

    const handleAnchor = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      const anchor = target.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const id = anchor.getAttribute("href")?.slice(1);
      if (!id) return;
      const section = document.getElementById(id);
      if (!section) return;
      event.preventDefault();
      const nav = document.querySelector("header .nav");
      const offset = (nav?.getBoundingClientRect().height || 66) + 14;
      const sectionPaddingTop = Number.parseFloat(getComputedStyle(section).paddingTop) || 0;
      const top = section.getBoundingClientRect().top + window.scrollY + sectionPaddingTop - offset;
      window.scrollTo({ top: id === "home" ? 0 : top, behavior: "smooth" });
      history.pushState(null, "", `#${id}`);
    };
    document.addEventListener("click", handleAnchor);
    return () => {
      observer.disconnect();
      document.removeEventListener("click", handleAnchor);
    };
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />
      <main id="home">
        <HeroSection />
        <div className="marquee-sec">
          <div className="wrap"><p className="eyebrow">Technologies &amp; Projects</p></div>
          <div className="marquee" aria-label="Technologies: Laravel, Totara, React, PostgreSQL, GraphQL, Docker">
            <div className="marquee-track" aria-hidden="true">
              <span>React</span><span className="sep">✦</span><span className="serif-i">Laravel</span><span className="sep">✦</span>
              <span>Totara</span><span className="sep">✦</span><span className="serif-i">PostgreSQL</span><span className="sep">✦</span>
              <span>GraphQL</span><span className="sep">✦</span><span className="serif-i">Docker</span><span className="sep">✦</span>
              <span>React</span><span className="sep">✦</span><span className="serif-i">Laravel</span><span className="sep">✦</span>
              <span>Totara</span><span className="sep">✦</span><span className="serif-i">PostgreSQL</span><span className="sep">✦</span>
              <span>GraphQL</span><span className="sep">✦</span><span className="serif-i">Docker</span><span className="sep">✦</span>
            </div>
          </div>
        </div>
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <ServicesSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
