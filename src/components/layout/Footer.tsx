export const Footer = () => (
  <footer>
    <div className="wrap">
      <div className="foot-grid">
        <div>
          <div className="foot-brand">Sampath<i>.</i></div>
          <p>Sampath Kumar Domakonda — Full Stack Developer based in Hyderabad, building secure and scalable web systems.</p>
        </div>
        <div>
          <h4>Navigate</h4>
          <ul>
            <li><a href="#about">About</a></li>
            <li><a href="#experience">Experience</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
        <div>
          <h4>Get in touch</h4>
          <ul>
            <li><a href="mailto:binnusampath@gmail.com">binnusampath@gmail.com</a></li>
            <li><a href="https://github.com/binnu123" target="_blank" rel="noopener noreferrer">GitHub</a></li>
            <li><a href="https://www.linkedin.com/in/sampath-kumar-domakonda/" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          </ul>
        </div>
      </div>
      <div className="foot-base">
        <span>© {new Date().getFullYear()} Sampath Kumar Domakonda — Full Stack Developer, India</span>
        <a href="#home">Back to top ↑</a>
      </div>
    </div>
  </footer>
);
