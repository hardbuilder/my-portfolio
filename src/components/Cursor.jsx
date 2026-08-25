import { useEffect, useRef } from 'react';

export default function Cursor() {
  const cursorRef = useRef(null);
  const trailRef = useRef(null);

  useEffect(() => {
    let mx = 0, my = 0, tx = 0, ty = 0;
    let animationFrameId;

    const onMouseMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (cursorRef.current) {
        cursorRef.current.style.left = mx + 'px';
        cursorRef.current.style.top = my + 'px';
      }
    };

    const animateTrail = () => {
      tx += (mx - tx) * 0.12;
      ty += (my - ty) * 0.12;
      if (trailRef.current) {
        trailRef.current.style.left = tx + 'px';
        trailRef.current.style.top = ty + 'px';
      }
      animationFrameId = requestAnimationFrame(animateTrail);
    };

    document.addEventListener('mousemove', onMouseMove);
    animateTrail();

    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <>
      <div id="cursor" className="cursor" ref={cursorRef}></div>
      <div id="cursor-trail" className="cursor-trail" ref={trailRef}></div>
    </>
  );
}
