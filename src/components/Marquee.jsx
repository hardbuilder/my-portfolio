import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export default function Marquee() {
  const marqueeRef = useRef(null);
  const tweenRef = useRef(null);

  useGSAP(() => {
    // GSAP seamless infinite horizontal loop
    const track = marqueeRef.current;

    // We store the tween in a ref so we can pause/play on hover
    tweenRef.current = gsap.to(track, {
      xPercent: -50,
      ease: "none",
      duration: 60, /* 1 Hour duration */
      repeat: -1,
    });
  }, { scope: marqueeRef });

  const handleMouseEnter = () => tweenRef.current?.pause();
  const handleMouseLeave = () => tweenRef.current?.play();

  const items = [
    "HackBengaluru 2024 — 1st Place", "///",
    "Smart India Hackathon — Winner", "///",
    "GFG HackFest — Best Full-Stack", "///",
    "Devfolio Build 2024 — Top 10", "///",
    "MLH Local Hack Day — Winner", "///",
  ];

  // We duplicate it multiple times to ensure the block is wide enough for large monitors
  const content = [...items, ...items, ...items];

  // The track contains 2 identical blocks side by side, GSAP loops smoothly between them
  return (
    <section 
      id="marquee-section" 
      aria-label="Hackathon wins"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="marquee-track" ref={marqueeRef}>
        <div className="marquee-inner">
          {content.map((text, i) => (
            text === "///" ? <span key={`a-${i}`} className="marquee-sep">{text}</span>
              : <span key={`a-${i}`} className="marquee-item">{text}</span>
          ))}
        </div>
        <div className="marquee-inner">
          {content.map((text, i) => (
            text === "///" ? <span key={`b-${i}`} className="marquee-sep">{text}</span>
              : <span key={`b-${i}`} className="marquee-item">{text}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
