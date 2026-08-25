export default function Contact() {
  const hoverProps = {
    onMouseEnter: () => document.body.classList.add('cursor-hover'),
    onMouseLeave: () => document.body.classList.remove('cursor-hover'),
  };

  return (
    <section id="contact">
      <div className="section-label mono">// 04 — contact</div>
      <div className="contact-inner reveal">
        <h2 className="contact-heading">Let's build<br/><span className="stroke-text">something.</span></h2>
        <p className="contact-sub mono">Currently open to full-time roles & freelance projects.</p>
        <div className="contact-links">
          <a href="mailto:om@example.com" className="contact-link" id="contact-email" {...hoverProps}>
            <span className="mono">01.</span> om@example.com <span className="arrow">↗</span>
          </a>
          <a href="https://github.com/om" target="_blank" rel="noopener noreferrer" className="contact-link" id="contact-github" {...hoverProps}>
            <span className="mono">02.</span> github.com/om <span className="arrow">↗</span>
          </a>
          <a href="https://linkedin.com/in/om" target="_blank" rel="noopener noreferrer" className="contact-link" id="contact-linkedin" {...hoverProps}>
            <span className="mono">03.</span> linkedin.com/in/om <span className="arrow">↗</span>
          </a>
        </div>
        <a href="#resume" className="btn-primary btn-resume" id="resume-btn" {...hoverProps}>Download Résumé ↓</a>
      </div>
    </section>
  );
}
