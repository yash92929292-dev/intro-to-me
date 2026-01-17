
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const Hero: React.FC = () => {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-line", {
        y: 200,
        rotate: 10,
        opacity: 0,
        duration: 1.5,
        stagger: 0.1,
        ease: "expo.out",
        delay: 3.5 // Wait for preloader
      });

      gsap.from(".hero-fade", {
        opacity: 0,
        y: 20,
        duration: 1,
        stagger: 0.2,
        delay: 4.5,
        ease: "power2.out"
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 md:px-12 pt-20">
      <div className="max-w-[1400px]">
        <h1 ref={titleRef} className="text-[12vw] md:text-[9vw] font-black leading-[0.85] tracking-tighter font-syne uppercase">
          <div className="overflow-hidden py-2">
            <span className="block hero-line">Shivraj</span>
          </div>
          <div className="overflow-hidden py-2">
            <span className="block hero-line italic text-outline text-transparent" style={{ WebkitTextStroke: '2px white' }}>Software</span>
          </div>
          <div className="overflow-hidden py-2">
            <span className="block hero-line">Engineer</span>
          </div>
        </h1>

        <div ref={subtitleRef} className="mt-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
          <div className="hero-fade max-w-sm text-sm text-white/60 leading-relaxed uppercase tracking-widest">
            Specializing in Android, MediaPipe AI, and Cloud Architecture. Enrolled in Google Cloud Arcade & Builder of custom browser extensions.
          </div>
          <div className="hero-fade flex gap-12 text-[10px] font-medium tracking-[0.3em] uppercase">
            <div>Android Developer<br/>Cloud Enthusiast</div>
            <div className="text-right">Project Archive<br/>Vol. 2024-25</div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 hero-fade">
        <div className="w-px h-12 bg-gradient-to-b from-white to-transparent animate-bounce" />
      </div>
    </section>
  );
};

export default Hero;
