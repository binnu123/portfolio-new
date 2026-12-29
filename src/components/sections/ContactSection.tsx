import { useState } from "react";

export const ContactSection = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("binnusampath@gmail.com");
    } catch {
      const input = document.createElement("textarea");
      input.value = "binnusampath@gmail.com";
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      input.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section id="contact" className="dark-band contact">
      <div className="wrap">
        <div className="sec-head reveal">
          <p className="eyebrow">Let's Connect</p>
          <h2>Let's build something <em className="serif">great.</em></h2>
        </div>
        <p className="lead reveal">Reach out for collaborations, opportunities, or a conversation about scalable software.</p>
        <div className="copy-row reveal">
          <button className="btn" onClick={copyEmail}>{copied ? "Copied ✓" : "Copy my email"}</button>
          <a className="text-link" href="mailto:binnusampath@gmail.com">binnusampath@gmail.com <span aria-hidden="true">→</span></a>
        </div>
        <div className="contact-grid">
          <a className="contact-card reveal" href="mailto:binnusampath@gmail.com">
            <span className="lbl">Email <span className="arr" aria-hidden="true">→</span></span>
            <div className="val">binnusampath@gmail.com</div>
          </a>
          <a className="contact-card reveal" href="https://github.com/binnu123" target="_blank" rel="noopener noreferrer">
            <span className="lbl">GitHub <span className="arr" aria-hidden="true">→</span></span>
            <div className="val">github.com/binnu123</div>
          </a>
          <a className="contact-card reveal" href="https://www.linkedin.com/in/sampath-kumar-domakonda/" target="_blank" rel="noopener noreferrer">
            <span className="lbl">LinkedIn <span className="arr" aria-hidden="true">→</span></span>
            <div className="val">in/sampath-kumar-domakonda</div>
          </a>
        </div>
      </div>
    </section>
  );
};
