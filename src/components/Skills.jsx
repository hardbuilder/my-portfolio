import { useState } from 'react';

const SkillPill = ({ name, active }) => {
  const [isActive, setIsActive] = useState(active);
  const hoverProps = {
    onMouseEnter: () => document.body.classList.add('cursor-hover'),
    onMouseLeave: () => document.body.classList.remove('cursor-hover'),
    onClick: () => setIsActive(!isActive),
  };
  return (
    <span className={`pill ${isActive ? 'active' : ''}`} {...hoverProps}>
      {name}
    </span>
  );
};

export default function Skills() {
  return (
    <section id="skills">
      <div className="section-label mono">// 03 — skills</div>
      <h2 className="section-heading reveal">Tech Stack</h2>
      <div className="skills-grid reveal">
        <div className="skill-category reveal">
          <h3 className="skill-cat-title mono">frontend</h3>
          <div className="skill-pills">
            <SkillPill name="React" />
            <SkillPill name="Next.js" />
            <SkillPill name="TypeScript" />
            <SkillPill name="Tailwind" />
            <SkillPill name="Redux" />
            <SkillPill name="Framer Motion" />
          </div>
        </div>
        <div className="skill-category reveal">
          <h3 className="skill-cat-title mono">backend</h3>
          <div className="skill-pills">
            <SkillPill name="Node.js" />
            <SkillPill name="Express" />
            <SkillPill name="Python" />
            <SkillPill name="FastAPI" />
            <SkillPill name="REST" />
            <SkillPill name="GraphQL" />
          </div>
        </div>
        <div className="skill-category reveal">
          <h3 className="skill-cat-title mono">cloud &amp; infra</h3>
          <div className="skill-pills">
            <SkillPill name="GCP" active={true} />
            <SkillPill name="Firebase" active={true} />
            <SkillPill name="Docker" />
            <SkillPill name="Cloud Run" />
            <SkillPill name="Pub/Sub" />
            <SkillPill name="BigQuery" />
          </div>
        </div>
        <div className="skill-category reveal">
          <h3 className="skill-cat-title mono">databases</h3>
          <div className="skill-pills">
            <SkillPill name="Firestore" />
            <SkillPill name="PostgreSQL" />
            <SkillPill name="Redis" />
            <SkillPill name="MongoDB" />
          </div>
        </div>
      </div>
      <div className="skills-watermark">FULL<br/>STACK</div>
    </section>
  );
}
