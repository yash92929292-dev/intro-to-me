
import React, { useState, useEffect, useRef } from 'react';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectSection from './components/ProjectSection';
import LiquidGradient from './components/LiquidGradient';
import Cursor from './components/Cursor';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SOCIAL_LINKS } from './constants';

gsap.registerPlugin(ScrollTrigger);

const AnimatedSocialLink: React.FC<{ 
  href: string; 
  label?: string; 
  icon: React.ReactNode;
  vertical?: boolean;
}> = ({ href, label, icon, vertical = false }) => {
  const linkRef = useRef<HTMLAnchorElement>(null);
  const iconRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const link = linkRef.current;
    const iconEl = iconRef.current;
    if (!link || !iconEl) return;

    const onMouseEnter = () => {
      gsap.to(iconEl, {
        rotate: 360,
        scale: 1.2,
        duration: 0.6,
        ease: "back.out(1.7)"
      });
      gsap.to(link, {
        x: vertical ? 0 : 10,
        y: vertical ? -5 : 0,
        color: "#ffffff",
        duration: 0.3
      });
    };

    const onMouseLeave = () => {
      gsap.to(iconEl, {
        rotate: 0,
        scale: 1,
        duration: 0.6,
        ease: "power2.out"
      });
      gsap.to(link, {
        x: 0,
        y: 0,
        color: "rgba(255,255,255,0.6)",
        duration: 0.3
      });
    };

    link.addEventListener('mouseenter', onMouseEnter);
    link.addEventListener('mouseleave', onMouseLeave);
    return () => {
      link.removeEventListener('mouseenter', onMouseEnter);
      link.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [vertical]);

  return (
    <a 
      ref={linkRef}
      href={href} 
      target="_blank" 
      rel="noopener noreferrer" 
      className={`flex items-center gap-4 text-white/60 transition-colors group ${vertical ? 'flex-col' : 'flex-row'}`}
      aria-label={label}
    >
      <div ref={iconRef} className="p-3 bg-white/5 rounded-full border border-white/10 group-hover:bg-white group-hover:text-black transition-colors duration-300">
        {icon}
      </div>
      {label && <span className="text-lg md:text-xl font-medium tracking-tight uppercase">{label}</span>}
    </a>
  );
};

const SocialSidebar: React.FC = () => {
  const sidebarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.from(sidebarRef.current, {
      x: -100,
      opacity: 0,
      duration: 1,
      delay: 4,
      ease: "expo.out"
    });
  }, []);

  return (
    <div ref={sidebarRef} className="fixed left-6 md:left-12 bottom-12 z-40 hidden lg:flex flex-col items-center gap-6">
      <div className="flex flex-col gap-4">
        <AnimatedSocialLink 
          href={SOCIAL_LINKS.linkedin}
          label=""
          vertical
          icon={<svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>}
        />
        <AnimatedSocialLink 
          href={SOCIAL_LINKS.github}
          label=""
          vertical
          icon={<svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>}
        />
      </div>
      <div className="w-px h-24 bg-gradient-to-t from-white/40 to-transparent" />
    </div>
  );
};

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (loading) return;

    // Slowed down marquee ScrollTrigger
    const marquee = marqueeRef.current;
    if (marquee) {
      gsap.to(marquee, {
        xPercent: -50,
        ease: "none",
        scrollTrigger: {
          trigger: marquee,
          start: "top bottom",
          end: "bottom top",
          scrub: 2.5, // Slowed down significantly with higher scrub value
        }
      });
    }
  }, [loading]);

  return (
    <main className="relative bg-[#050505] selection:bg-white selection:text-black">
      {loading && <Preloader onComplete={() => setLoading(false)} />}
      
      {!loading && (
        <>
          <Cursor />
          <Navbar />
          <SocialSidebar />
          <LiquidGradient />
          
          <div id="smooth-wrapper">
            <div id="smooth-content">
              <Hero />
              
              <ProjectSection />

              <section id="about" className="min-h-screen flex items-center px-6 md:px-12 py-32 bg-white text-black relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center w-full max-w-[1400px] mx-auto">
                  <div className="space-y-8">
                    <h2 className="text-6xl md:text-8xl font-black font-syne uppercase tracking-tighter leading-none">
                      AI & Cloud<br/>Driven
                    </h2>
                    <p className="text-xl md:text-2xl leading-relaxed max-w-lg font-light">
                      I am Shivraj, a developer passionate about building intelligent Android applications using MediaPipe and mastering cloud infrastructure through the Google Cloud Arcade program.
                    </p>
                    <div className="flex flex-wrap gap-4">
                       {["Android", "Cloud", "AI", "MediaPipe"].map(skill => (
                         <span key={skill} className="px-5 py-2 border border-black rounded-full text-[10px] uppercase tracking-widest font-bold hover:bg-black hover:text-white transition-colors cursor-default">
                           {skill}
                         </span>
                       ))}
                    </div>
                  </div>
                  <div className="relative aspect-square overflow-hidden group rounded-2xl shadow-2xl">
                    <img 
                      src="https://picsum.photos/seed/shivraj-dev/1000/1000" 
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                      alt="Developer at work"
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-700" />
                  </div>
                </div>
              </section>

              <footer id="contact" className="min-h-screen flex flex-col justify-center items-center p-6 md:p-12 bg-black text-white relative overflow-hidden">
                <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full whitespace-nowrap opacity-5 pointer-events-none select-none">
                  <div ref={marqueeRef} className="text-[25vw] font-black font-syne uppercase leading-none tracking-tighter inline-block">
                    SHIVRAJ • ANDROID • CLOUD • AI • SHIVRAJ • ANDROID • CLOUD • AI • SHIVRAJ • ANDROID • CLOUD • AI • 
                  </div>
                </div>

                <div className="z-10 flex flex-col items-center gap-12 text-center max-w-full w-full">
                  <div className="text-7xl md:text-[10vw] font-black font-syne uppercase tracking-tighter leading-[0.85]">
                    Let's<br/>
                    <span className="italic text-transparent" style={{ WebkitTextStroke: '1px white' }}>Connect</span>
                  </div>
                  
                  <div className="space-y-6 flex flex-col items-center w-full overflow-hidden">
                    <p className="text-[12px] uppercase tracking-[0.5em] opacity-60 font-medium">Direct Contact</p>
                    <a 
                      href={`mailto:${SOCIAL_LINKS.email}`}
                      className="text-lg sm:text-2xl md:text-4xl lg:text-6xl font-bold font-syne hover:text-white/40 transition-all duration-500 relative group text-center whitespace-nowrap block w-full px-4"
                    >
                      <span className="relative z-10">{SOCIAL_LINKS.email}</span>
                      <span className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 w-[80%] h-0.5 md:h-1 bg-white scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />
                    </a>
                  </div>

                  <div className="flex gap-10 lg:hidden mt-8">
                    <AnimatedSocialLink 
                      href={SOCIAL_LINKS.linkedin}
                      label="LinkedIn"
                      icon={<svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>}
                    />
                    <AnimatedSocialLink 
                      href={SOCIAL_LINKS.github}
                      label="GitHub"
                      icon={<svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>}
                    />
                  </div>
                </div>

                <div className="absolute bottom-12 w-full px-6 md:px-12 flex justify-between items-end opacity-20 hover:opacity-100 transition-opacity">
                   <div className="text-[5vw] font-black font-syne tracking-tighter leading-none select-none">
                    SHIVRAJ
                  </div>
                  <div className="text-[10px] uppercase tracking-[0.3em] font-medium hidden sm:block">
                    EST 2024 • VOL III
                  </div>
                </div>
              </footer>
            </div>
          </div>
        </>
      )}
    </main>
  );
};

export default App;
