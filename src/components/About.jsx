import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import pictureImg from '../assets/Portfolio/ravi-profile.jpg';
import { useData } from '../context/DataContext';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const { data } = useData();
  const { about, profile } = data;
  const profileImage = profile?.image || pictureImg;

  const sectionRef = useRef(null);
  const cardRefs = useRef([]);
  const imageCardRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    gsap.fromTo(
      cardRefs.current,
      { y: 80, opacity: 0, scale: 0.95 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 1,
        stagger: 0.15,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 70%',
          toggleActions: 'play none none reverse',
        },
      }
    );

    const cards = cardRefs.current;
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

    // Subtle 3D tilt on the profile image card
    const imgCard = imageCardRef.current;
    let tiltCleanup = () => {};
    if (imgCard && !window.matchMedia('(hover: none)').matches) {
      const handleTilt = (e) => {
        const rect = imgCard.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        gsap.to(imgCard, { rotationY: px * 10, rotationX: -py * 10, duration: 0.4, ease: 'power2.out', transformPerspective: 800 });
      };
      const resetTilt = () => gsap.to(imgCard, { rotationY: 0, rotationX: 0, duration: 0.6, ease: 'power3.out' });
      imgCard.addEventListener('mousemove', handleTilt);
      imgCard.addEventListener('mouseleave', resetTilt);
      tiltCleanup = () => {
        imgCard.removeEventListener('mousemove', handleTilt);
        imgCard.removeEventListener('mouseleave', resetTilt);
      };
    }

    return () => {
      cleanups.forEach((fn) => fn());
      tiltCleanup();
    };
  }, []);

  const addToRefs = (el) => {
    if (el && !cardRefs.current.includes(el)) {
      cardRefs.current.push(el);
    }
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full min-h-screen bg-[#050505] text-white py-24 md:py-32 px-6 md:px-12 flex flex-col justify-center select-none overflow-hidden"
    >
      <div className="absolute top-1/4 left-10 w-[500px] h-[500px] bg-red-600/10 rounded-full blur-[160px] pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[160px] pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto w-full space-y-12 md:space-y-16">
        <div className="flex flex-col items-start space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded bg-black/80 backdrop-blur-2xl border border-red-600/40 text-xs font-mono uppercase tracking-widest text-white shadow-2xl">
            <span className="w-2 h-2 rounded-full bg-red-600 animate-ping"></span>
            <span className="text-red-500 font-bold">01</span>
            <span className="text-white/40">|</span>
            <span>ABOUT ME</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-white">
            WHO I AM <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-rose-600 to-red-700 drop-shadow-[0_0_30px_rgba(229,9,20,0.4)]">
              & WHAT I BUILD.
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Profile image card */}
          <div className="md:col-span-4 flex items-start justify-center md:justify-start" style={{ perspective: '1000px' }}>
            <div
              ref={imageCardRef}
              className="relative w-full max-w-[280px] group [transform-style:preserve-3d]"
            >
              <div className="absolute -inset-2 rounded-[2rem] bg-gradient-to-br from-cyan-400/40 via-red-600/20 to-transparent blur-2xl opacity-70 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative rounded-[1.75rem] p-2 bg-[#141414]/90 border border-white/15 shadow-[0_25px_60px_rgba(0,0,0,0.85)] backdrop-blur-xl">
                <img
                  src={profileImage}
                  alt={`Portrait of ${profile.name}`}
                  className="w-full aspect-[4/5] object-cover rounded-[1.4rem] shadow-[0_0_25px_rgba(34,211,238,0.25)]"
                  loading="lazy"
                />
              </div>
              <div className="mt-4 text-center md:text-left">
                <p className="font-black text-lg text-white tracking-tight">{profile.name}</p>
                <p className="text-xs font-mono uppercase tracking-widest text-cyan-400/90">{profile.title}</p>
              </div>
            </div>
          </div>

          {/* Bio card */}
          <div
            ref={addToRefs}
            className="md:col-span-8 p-8 md:p-12 bg-[#141414]/90 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] shadow-2xl flex flex-col justify-center relative group hover:border-red-600/60 transition-all duration-500 overflow-hidden"
          >
            <div
              className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ background: 'radial-gradient(400px circle at var(--mouse-x) var(--mouse-y), rgba(229,9,20,0.15), transparent 70%)' }}
            ></div>

            <div className="space-y-5 relative z-10">
              <h3 className="text-xs font-mono uppercase tracking-widest text-red-500 font-bold">Bio</h3>
              <p className="text-base md:text-lg text-white/85 font-light leading-relaxed">{about.text}</p>
            </div>
          </div>

          {/* Currently Learning */}
          <div
            ref={addToRefs}
            className="md:col-span-6 p-8 md:p-10 bg-[#141414]/90 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] shadow-2xl relative group hover:border-cyan-500/50 transition-all duration-500 overflow-hidden"
          >
            <div
              className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ background: 'radial-gradient(400px circle at var(--mouse-x) var(--mouse-y), rgba(34,211,238,0.12), transparent 70%)' }}
            ></div>
            <h3 className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-bold mb-5 relative z-10">Currently Learning</h3>
            <ul className="space-y-3.5 text-sm text-white/80 font-light relative z-10">
              {about.currentlyLearning.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="text-cyan-400 font-bold">&#8250;</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Interests */}
          <div
            ref={addToRefs}
            className="md:col-span-6 p-8 md:p-10 bg-[#141414]/90 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] shadow-2xl relative group hover:border-red-600/60 transition-all duration-500 overflow-hidden"
          >
            <div
              className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ background: 'radial-gradient(400px circle at var(--mouse-x) var(--mouse-y), rgba(229,9,20,0.15), transparent 70%)' }}
            ></div>
            <h3 className="text-xs font-mono uppercase tracking-widest text-red-500 font-bold mb-5 relative z-10">Interests</h3>
            <div className="flex flex-wrap gap-2 relative z-10">
              {about.interests.map((item) => (
                <span
                  key={item}
                  className="px-3.5 py-1.5 rounded bg-white/5 border border-white/10 text-xs font-mono text-white/80 hover:border-red-600/40 hover:bg-red-600/10 transition-colors"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
