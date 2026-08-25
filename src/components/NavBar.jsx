import { useEffect, useState } from 'react';

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, { threshold: 0.4 });

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const hoverProps = {
    onMouseEnter: () => document.body.classList.add('cursor-hover'),
    onMouseLeave: () => document.body.classList.remove('cursor-hover'),
  };

  return (
    <nav id="nav" className={scrolled ? 'scrolled' : ''}>
      <div className="nav-logo"><span className="mono">&lt;</span>om<span className="mono">/&gt;</span></div>
      <ul className="nav-links">
        <li><a href="#about" className={activeSection === 'about' ? 'active' : ''} {...hoverProps}>about</a></li>
        <li><a href="#projects" className={activeSection === 'projects' ? 'active' : ''} {...hoverProps}>projects</a></li>
        <li><a href="#skills" className={activeSection === 'skills' ? 'active' : ''} {...hoverProps}>skills</a></li>
        <li><a href="#contact" className={activeSection === 'contact' ? 'active' : ''} {...hoverProps}>contact</a></li>
      </ul>
      <a href="#contact" className="nav-cta" {...hoverProps}>Hire me &rarr;</a>
    </nav>
  );
}
