
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROJECTS } from '../constants';

gsap.registerPlugin(ScrollTrigger);

const ProjectSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.project-card');
      if (cards.length === 0) return;

      const horizontalTween = gsap.to(cards, {
        xPercent: -100 * (cards.length - 1),
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          scrub: 1, 
          snap: 1 / (cards.length - 1),
          start: "top top",
          end: () => `+=${(sectionRef.current?.offsetWidth || 1000) * 1.5}`, // Balanced speed
          invalidateOnRefresh: true,
        }
      });

      cards.forEach((card) => {
        const img = card.querySelector('img');
        if (img) {
          gsap.to(img, {
            x: -60,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              containerAnimation: horizontalTween,
              scrub: true,
              start: "left right",
              end: "right left",
            }
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="work" ref={sectionRef} className="relative min-h-screen bg-[#080808] overflow-hidden flex items-center">
      <div className="absolute top-20 left-12 z-10 flex items-center gap-4">
        <span className="w-8 h-px bg-white/40" />
        <h2 className="text-xs uppercase tracking-[0.4em] font-medium opacity-60">Selected Works</h2>
      </div>

      <div ref={containerRef} className="flex gap-20 px-12 items-center">
        {PROJECTS.map((project) => (
          <div 
            key={project.id} 
            className="project-card relative flex-shrink-0 w-[80vw] md:w-[600px] h-[70vh] group cursor-pointer"
          >
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden rounded-sm grayscale group-hover:grayscale-0 transition-all duration-700 ease-expo">
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors" />
            </div>

            <div className="absolute bottom-[-60px] left-0 w-full flex justify-between items-end py-8">
              <div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-white/50 mb-2">{project.category}</div>
                <h3 className="text-5xl md:text-7xl font-bold font-syne tracking-tighter uppercase">{project.title}</h3>
              </div>
              <div className="text-5xl font-syne opacity-10">0{project.id}</div>
            </div>
          </div>
        ))}
        <div className="w-[40vw] flex-shrink-0" />
      </div>
    </section>
  );
};

export default ProjectSection;
