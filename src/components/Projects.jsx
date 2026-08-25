import ProjectCard from './ProjectCard';

export default function Projects() {
  return (
    <section id="projects">
      <div className="section-label mono">// 02 — projects</div>
      <h2 className="section-heading reveal">Selected Work</h2>
      <div className="fullscreen-grid">
        
        <ProjectCard 
          id="proj-collab" 
          sizeClass="project-card-full"
          tag="Featured · React · Firebase"
          title="CollabSync"
          desc="Real-time collaborative code editor with live cursors, presence indicators, and AI-assisted code review. Built for teams who ship fast."
          tech={['React', 'Firebase RTDB', 'Monaco Editor', 'GCP Run']}
          metricNum="2.4k"
          metricLabel="users"
          link="#"
          delay={0}
        />

        <ProjectCard 
          id="proj-cloud" 
          sizeClass="project-card-full"
          tag="GCP · Serverless"
          title="CloudVault"
          desc="End-to-end encrypted file storage with role-based access control and audit logs. Deployed on GCP with auto-scaling."
          tech={['GCP', 'Cloud Functions', 'Firestore']}
          metricNum="50GB+"
          metricLabel="stored"
          link="#"
          delay={0.07}
        />

        <ProjectCard 
          id="proj-ai" 
          sizeClass="project-card-full"
          tag="ML · API"
          title="SnapGrade"
          desc="AI-powered exam paper grader using computer vision. Cuts grading time by 80%."
          tech={['Python', 'GCP Vision', 'React']}
          link="#"
          delay={0.14}
        />

        <ProjectCard 
          id="proj-auth" 
          sizeClass="project-card-full"
          tag="Auth · SDK"
          title="AuthKit"
          desc="Drop-in auth SDK with Firebase, OAuth, and magic-link support. 300+ downloads."
          tech={['TypeScript', 'Firebase Auth']}
          link="#"
          delay={0.21}
        />

        <ProjectCard 
          id="proj-dash" 
          sizeClass="project-card-full"
          tag="Dashboard · Analytics"
          title="PulseBoard"
          desc="Real-time analytics dashboard with live charts, alerting webhooks, and multi-tenant support. Processes 1M+ events/day on GCP Pub/Sub."
          tech={['Next.js', 'GCP Pub/Sub', 'BigQuery', 'Recharts']}
          metricNum="1M+"
          metricLabel="events/day"
          link="#"
          delay={0.28}
        />

      </div>
    </section>
  );
}
