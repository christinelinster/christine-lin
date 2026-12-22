import { useEffect, useRef } from 'react';

export default function TrackingEyes({ x, y, scale = 1 }) {
  const face = useRef(null);
  const eyes = useRef(null);

  useEffect(() => {
    const motion = window.matchMedia('(any-pointer: fine) and (prefers-reduced-motion: no-preference)');
    const pupils = eyes.current;
    let pointer;
    let frame;

    function look() {
      frame = null;
      // Use the face's local coordinates so tilted sketches track accurately.
      const matrix = face.current.getScreenCTM();
      if (!matrix || !pointer) return;
      const point = pointer.matrixTransform(matrix.inverse());
      const distance = Math.max(65, Math.hypot(point.x, point.y));
      pupils.style.transform = `translate(${point.x / distance * 3}px, ${point.y / distance * 2.5}px)`;
    }

    function schedule() {
      if (pointer && !frame) frame = requestAnimationFrame(look);
    }

    function reset() {
      pointer = null;
      cancelAnimationFrame(frame);
      frame = null;
      pupils.style.removeProperty('transform');
    }

    function track(event) {
      if (!motion.matches || event.pointerType !== 'mouse') return;
      pointer = new DOMPoint(event.clientX, event.clientY);
      schedule();
    }

    const controller = new AbortController();
    const options = { signal: controller.signal };
    window.addEventListener('pointermove', track, options);
    window.addEventListener('scroll', schedule, options);
    window.addEventListener('resize', schedule, options);
    document.addEventListener('pointerleave', reset, options);
    window.addEventListener('blur', reset, options);
    motion.addEventListener('change', reset, options);
    return () => {
      controller.abort();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <g ref={face} transform={`translate(${x} ${y}) scale(${scale})`}>
      <path ref={eyes} className="sketch-eyes" d="M-10 -2v3M10 -2v3" strokeWidth="4.5" />
    </g>
  );
}
