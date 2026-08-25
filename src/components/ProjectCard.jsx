import { useRef } from 'react';

export default function ProjectCard({ id, sizeClass, tag, title, desc, tech, metricNum, metricLabel, link, delay, children }) {
  const cardRef = useRef(null);

  const handleMouseLeave = () => {
    document.body.classList.remove('cursor-hover');
  };

  const handleMouseEnter = () => {
    document.body.classList.add('cursor-hover');
  };

  return (
    <div 
      ref={cardRef}
      className={`project-strip reveal`} 
      id={id} 
      tabIndex="0"
      style={{ transitionDelay: `${delay}s` }}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
    >
      <div className="strip-bg"></div>
      
      <div className="strip-left">
        <h3 className="strip-title">{title}</h3>
        <div className="strip-tech mono">
          {tech && tech.map((t, i) => <span key={i}>{t}</span>)}
        </div>
      </div>

      <div className="strip-mid">
        {tag && <div className="strip-tag mono">{tag}</div>}
        <p className="strip-desc">{desc}</p>
        {children}
      </div>

      <div className="strip-right">
        {metricNum && (
          <div className="strip-metric">
            <span className="metric-num">{metricNum}</span>
            <span className="mono">{metricLabel}</span>
          </div>
        )}
        {link && (
          <a href={link} className="strip-link mono" aria-label={`View ${title} project`}
             onMouseEnter={() => document.body.classList.add('cursor-hover')}
             onMouseLeave={() => document.body.classList.remove('cursor-hover')}
          >
            view project &rarr;
          </a>
        )}
      </div>
      
      <div className="strip-accent-line"></div>
    </div>
  );
}
