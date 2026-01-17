
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface PreloaderProps {
  onComplete: () => void;
}

const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => onComplete()
      });

      // Simple counter animation
      let count = { value: 0 };
      tl.to(count, {
        value: 100,
        duration: 2.5,
        ease: "power4.inOut",
        onUpdate: () => {
          if (counterRef.current) {
            counterRef.current.innerText = Math.round(count.value).toString().padStart(3, '0');
          }
        }
      });

      tl.to(barRef.current, {
        width: "100%",
        duration: 2.5,
        ease: "power4.inOut",
      }, 0);

      // Final reveal
      tl.to(containerRef.current, {
        yPercent: -100,
        duration: 1.2,
        ease: "expo.inOut",
      });

      tl.to(".reveal-block", {
        scaleY: 0,
        stagger: 0.1,
        duration: 1,
        ease: "expo.inOut"
      }, "-=0.8");
    });

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-full flex">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="reveal-block flex-1 bg-zinc-900 origin-top h-full" />
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center">
        <div ref={counterRef} className="text-8xl md:text-[12rem] font-bold font-syne tracking-tighter opacity-80">
          000
        </div>
        <div className="w-64 h-px bg-white/20 mt-4 overflow-hidden">
          <div ref={barRef} className="h-full bg-white w-0" />
        </div>
        <div className="mt-4 uppercase tracking-[0.3em] text-[10px] text-white/50">
          Initializing Experience
        </div>
      </div>
    </div>
  );
};

export default Preloader;
