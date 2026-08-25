export default function About() {
  return (
    <section id="about">
      <div className="section-label mono">// 01 — about</div>
      <div className="about-grid reveal">
        <div className="about-statement">
          <h2 className="about-heading">I turn coffee &amp; commits into <em>products people use.</em></h2>
          <p className="about-body">Final-year CS undergrad at Presidency University, Bengaluru. I build full-stack systems that are fast, scalable, and actually shipped — not just demo-ware. From cloud-native backends to pixel-perfect UIs.</p>
          <div className="about-stats reveal">
            <div className="stat reveal"><span className="stat-num">5+</span><span className="stat-label mono">Hackathons Won</span></div>
            <div className="stat reveal"><span className="stat-num">12+</span><span className="stat-label mono">Projects Shipped</span></div>
            <div className="stat reveal"><span className="stat-num">3+</span><span className="stat-label mono">Years Building</span></div>
          </div>
        </div>
        <div className="about-terminal">
          <div className="terminal-header">
            <span className="dot red"></span><span className="dot yellow"></span><span className="dot green"></span>
            <span className="terminal-title mono">om@dev:~</span>
          </div>
          <div className="terminal-body mono reveal" id="terminal-body">
            <div className="t-line"><span className="t-prompt">$</span> whoami</div>
            <div className="t-line t-out">Om — Full-Stack Engineer</div>
            <div className="t-line"><span className="t-prompt">$</span> cat skills.json</div>
            <div className="t-line t-out">&#123;</div>
            <div className="t-line t-out">&nbsp;&nbsp;"frontend": ["React", "Next.js", "TypeScript"],</div>
            <div className="t-line t-out">&nbsp;&nbsp;"backend": ["Node.js", "Express", "Python"],</div>
            <div className="t-line t-out">&nbsp;&nbsp;"cloud": ["Firebase", "GCP", "Docker"],</div>
            <div className="t-line t-out">&nbsp;&nbsp;"db": ["Firestore", "PostgreSQL", "Redis"]</div>
            <div className="t-line t-out">&#125;</div>
            <div className="t-line"><span className="t-prompt">$</span> echo $STATUS</div>
            <div className="t-line t-out t-green">open_to_work=true</div>
            <div className="t-line t-cursor"><span className="t-prompt">$</span> <span className="blink">█</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}
