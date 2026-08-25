import { useEffect, useRef, useState } from 'react';

export default function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      // Calculate normalized coordinates (-1 to 1) from the center of the hero section
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      setMousePos({ x, y });
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
      return () => container.removeEventListener('mousemove', handleMouseMove);
    }
  }, []);

  const hoverProps = {
    onMouseEnter: () => document.body.classList.add('cursor-hover'),
    onMouseLeave: () => document.body.classList.remove('cursor-hover'),
  };

  return (
    <section id="hero" className="parallax-hero" ref={containerRef}>
      
      {/* LAYER 1: Background (Moves opposite to mouse, slow) */}
      <div 
        className="parallax-layer parallax-bg"
        style={{ transform: `translate(${-mousePos.x * 20}px, ${-mousePos.y * 20}px) scale(1.05)` }}
      >
        <img src="/just bg.png" alt="" />
        <div className="noise-overlay"></div>
        <div className="hero-grid-lines"></div>
      </div>

      {/* LAYER 2: Text Elements (Moves with mouse, medium) */}
      <div 
        className="parallax-layer parallax-text"
        style={{ transform: `translate(${mousePos.x * 40}px, ${mousePos.y * 40}px)` }}
      >
        <div className="parallax-text-inner">
          <p className="hero-label mono">[ Full-Stack Engineer &middot; 2024 ]</p>
          <h1 className="hero-title hero-title-center">
            <div className="line-mask" style={{ display: 'block' }}>
              <span className="line-inner">BUILD</span>
            </div>
            
            <div className="hero-bottom-line">
              <div className="hero-split-left">
                <span className="line-mask"><span className="line-inner stroke-text">SHIP</span></span>
              </div>
              <div className="hero-spacer"></div>
              <div className="hero-split-right">
                <span className="line-mask"><span className="line-inner">SCALE.</span></span>
              </div>
            </div>
          </h1>
        </div>
      </div>

      {/* LAYER 3: Portrait Cutout (Moves with mouse, fast, anchored bottom) */}
      <div 
        className="parallax-layer parallax-portrait"
        style={{ transform: `translate(${mousePos.x * 80}px, ${mousePos.y * 20}px)` }}
      >
        <img src="/om photo no bg.png" alt="Om — Software Engineer" />
      </div>

      {/* FOREGROUND STATIC UI */}
      <div className="hero-ctas-center">
        <a href="#projects" className="btn-primary" {...hoverProps}>View Work</a>
        <a href="#contact" className="btn-ghost" {...hoverProps}>Get in touch</a>
      </div>
      <div className="hero-scroll-hint mono">scroll_down &darr;</div>

    </section>
  );
}
