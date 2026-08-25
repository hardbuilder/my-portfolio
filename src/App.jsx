import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

import Cursor from './components/Cursor';
import NavBar from './components/NavBar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function App() {
  useGSAP(() => {
    // Collect all elements that should reveal
    const revealEls = gsap.utils.toArray('.reveal');
    
    // Setup ScrollTrigger batching for high-performance, staggered revealing
    ScrollTrigger.batch(revealEls, {
      interval: 0.1, // limit batching time window
      batchMax: 3,   // maximum elements inside a batch block
      onEnter: batch => gsap.to(batch, {
        opacity: 1, 
        y: 0, 
        stagger: { each: 0.15 }, 
        duration: 1, 
        ease: 'power3.out', 
        overwrite: true
      }),
      start: "top 85%", // Trigger animation when element enters bottom 15% of viewport
    });
  }, []);

  return (
    <>
      <Cursor />
      <NavBar />
      <Hero />
      <Marquee />
      <About />
      <Projects />
      <Skills />
      <Contact />
      <Footer />
    </>
  );
}
