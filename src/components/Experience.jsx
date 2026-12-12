import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useData } from '../context/DataContext';

gsap.registerPlugin(ScrollTrigger);

const gradients = [
  'from-[#1f0a0c] via-[#121212] to-[#0a0a0a]',
  'from-[#1a0809] via-[#111111] to-[#090909]',
  'from-[#220a0d] via-[#131313] to-[#0a0a0a]',
  'from-[#1d090b] via-[#101010] to-[#080808]',
];

const Experience = () => {
  const { data } = useData();
  const experience = data.experience;

  const containerRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    const cards = cardRefs.current;
    if (!cards.length) return;

    const media = gsap.matchMedia();
    media.add('(min-width: 768px)', () => {
      cards.forEach((card, index) => {
        if (index === cards.length - 1) return;
        gsap.to(card, {
          scale: 0.94 - index * 0.02,
          y: -15 - index * 8,
          filter: 'blur(4px)',
          opacity: 0.5,
          scrollTrigger: {
            trigger: card,
            start: `top ${90 + index * 20}px`,
            end: 'bottom top',
            scrub: true,
          },
        });
      });

      const cleanups = [];
      cards.forEach((card) => {
        if (!card) return;
        const listener = (e) => {
          const rect = card.getBoundingClientRect();
          card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
          card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
        };
        card.addEventListener('mousemove', listener);
        cleanups.push(() => card.removeEventListener('mousemove', listener));
      });

      return () => cleanups.forEach((fn) => fn());
    });

    return () => media.revert();
  }, [experience]);

  const addToRefs = (el) => {
    if (el && !cardRefs.current.includes(el)) {
      cardRefs.current.push(el);
    }
  };

  if (!experience.length) return null;

  return (
    <section
      id="experience"
      ref={containerRef}
      className="relative w-full bg-[#050505] text-white py-20 px-6 md:px-12 select-none overflow-hidden"
    >
      <div className="absolute top-1/3 left-1/4 w-[450px] h-[450px] bg-red-600/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="relative z-10 max-w-6xl mx-auto w-full space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2">
          <div className="space-y-3 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-black/80 backdrop-blur-xl border border-red-600/40 text-[11px] font-mono uppercase tracking-widest text-white shadow-xl">
              <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-ping"></span>
              <span className="text-red-500 font-bold">02</span>
              <span className="text-white/40">|</span>
              <span>EXPERIENCE</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight leading-tight">
              INTERNSHIPS <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-rose-600 to-red-700 drop-shadow-[0_0_25px_rgba(229,9,20,0.35)]">
                & HANDS-ON WORK.
              </span>
            </h2>
          </div>
        </div>

        <div className="relative flex flex-col gap-8 pb-20">
          {experience.map((item, index) => (
            <div
              key={item.id}
              ref={addToRefs}
              className={`md:sticky w-full p-5 md:p-8 rounded-2xl bg-gradient-to-br ${gradients[index % gradients.length]} backdrop-blur-2xl border border-white/10 shadow-[0_20px_45px_rgba(0,0,0,0.85)] flex flex-col justify-between min-h-[220px] md:min-h-[260px] transform-gpu transition-all overflow-hidden group hover:border-red-600/50`}
              style={{ zIndex: index + 1, top: `${95 + index * 16}px` }}
            >
              <div
                className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"
                style={{ background: 'radial-gradient(350px circle at var(--mouse-x) var(--mouse-y), rgba(229,9,20,0.18), transparent 70%)' }}
              ></div>
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-[2px] bg-gradient-to-r from-transparent via-red-600 to-transparent z-10"></div>

              <div className="flex items-start justify-between w-full mb-4 relative z-10 gap-3">
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-red-500 px-2.5 py-0.5 rounded bg-red-600/10 border border-red-600/25">
                  {item.duration}
                </span>
                <span className="text-2xl md:text-3xl font-mono font-black text-white/20">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start my-auto relative z-10">
                <div className="lg:col-span-5 space-y-1.5">
                  <h3 className="text-xl md:text-2xl font-black text-white tracking-tight leading-snug group-hover:text-red-500 transition-colors duration-300">
                    {item.role}
                  </h3>
                  <p className="text-sm text-white/70 font-medium">{item.company}</p>
                  {item.location && <p className="text-xs text-white/40 font-mono">{item.location}</p>}
                  {item.project && <p className="text-xs text-white/50 font-mono">{item.project}</p>}
                </div>
                <div className="lg:col-span-7 space-y-3">
                  <p className="text-xs md:text-sm text-white/70 font-light leading-relaxed">{item.description}</p>
                  {item.technologies?.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {item.technologies.map((tech) => (
                        <span key={tech} className="text-[10px] font-mono text-white/70 bg-white/5 border border-white/10 px-2.5 py-1 rounded">
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="absolute bottom-4 right-4 w-1.5 h-1.5 rounded-full bg-red-600 group-hover:shadow-[0_0_10px_#E50914] z-10 transition-all"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
