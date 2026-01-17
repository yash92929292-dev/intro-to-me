
import React from 'react';
import { gsap } from 'gsap';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { NAV_LINKS } from '../constants';

gsap.registerPlugin(ScrollToPlugin);

const Navbar: React.FC = () => {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      gsap.to(window, {
        duration: 1.2,
        scrollTo: { y: target, autoKill: false },
        ease: "expo.inOut"
      });
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 md:px-12 py-8 mix-blend-difference">
      <div 
        className="text-xl font-bold font-syne uppercase tracking-tighter cursor-pointer"
        onClick={() => gsap.to(window, { duration: 1.2, scrollTo: 0, ease: "expo.inOut" })}
      >
        SHIVRAJ
      </div>
      
      <div className="hidden md:flex gap-12">
        {NAV_LINKS.map((link) => (
          <a 
            key={link.label} 
            href={link.href}
            onClick={(e) => handleNavClick(e, link.href)}
            className="text-[10px] uppercase tracking-[0.2em] hover:text-white/60 transition-colors relative group"
          >
            {link.label}
            <span className="absolute -bottom-1 left-0 w-full h-px bg-white scale-x-0 group-hover:scale-x-100 transition-transform origin-right duration-500" />
          </a>
        ))}
      </div>

      <div className="flex items-center gap-6">
        <div className="hidden md:block text-[8px] uppercase tracking-[0.4em] opacity-40">
          Available for projects
        </div>
        <div className="flex flex-col gap-1.5 cursor-pointer group">
          <div className="w-6 h-px bg-white group-hover:w-8 transition-all"></div>
          <div className="w-6 h-px bg-white group-hover:w-4 transition-all self-end"></div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
