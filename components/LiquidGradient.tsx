
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const LiquidGradient: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const blobs = containerRef.current?.querySelectorAll('.blob');
    if (!blobs) return;

    blobs.forEach((blob) => {
      gsap.to(blob, {
        x: 'random(-200, 200)',
        y: 'random(-200, 200)',
        scale: 'random(1, 1.5)',
        duration: 'random(10, 20)',
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    });
  }, []);

  return (
    <div ref={containerRef} className="fixed inset-0 z-[-1] overflow-hidden opacity-30 blur-[100px] pointer-events-none">
      <div className="blob absolute top-[10%] left-[20%] w-[500px] h-[500px] bg-purple-600 rounded-full mix-blend-screen opacity-50" />
      <div className="blob absolute bottom-[20%] right-[10%] w-[600px] h-[600px] bg-blue-600 rounded-full mix-blend-screen opacity-40" />
      <div className="blob absolute top-[40%] right-[30%] w-[400px] h-[400px] bg-indigo-500 rounded-full mix-blend-screen opacity-30" />
    </div>
  );
};

export default LiquidGradient;
