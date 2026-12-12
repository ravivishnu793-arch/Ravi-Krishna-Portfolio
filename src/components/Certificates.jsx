import { useEffect, useRef, useState } from 'react';
import { useData } from '../context/DataContext';
import CertificateModal from './CertificateModal';

const CertCard = ({ cert, onOpen }) => (
  <button
    type="button"
    onClick={() => onOpen(cert)}
    className="text-left group flex-shrink-0 w-[230px] sm:w-[260px] rounded-[1.5rem] bg-[#111315]/95 border border-white/10 hover:border-cyan-400/50 transition-all duration-300 shadow-[0_18px_40px_rgba(0,0,0,0.28)] hover:shadow-[0_24px_50px_rgba(34,211,238,0.12)] overflow-hidden flex flex-col focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400 transform-gpu hover:-translate-y-1"
  >
    <div className="relative h-44 bg-gradient-to-br from-white via-[#f8fafc] to-[#e2e8f0] flex items-center justify-center overflow-hidden border-b border-white/15">
      {cert.image ? (
        <img
          src={cert.image}
          alt={cert.title}
          className="w-full h-full object-contain bg-white/90 p-2 group-hover:scale-[1.02] transition-transform duration-500"
          draggable={false}
        />
      ) : (
        <div className="flex items-center justify-center w-full h-full bg-gradient-to-br from-[#111827] via-[#0f172a] to-[#111827]">
          <svg className="w-10 h-10 text-white/15 group-hover:text-cyan-400/40 transition-colors" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
      )}
      {cert.featured && (
        <span className="absolute top-2 right-2 px-2 py-0.5 bg-cyan-400 text-[#0b0b0b] text-[9px] font-black uppercase tracking-[0.18em] rounded-full shadow-[0_0_16px_rgba(34,211,238,0.5)]">
          Featured
        </span>
      )}
    </div>
    <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
      <div className="space-y-1.5">
        <h3 className="text-sm font-bold text-white leading-snug line-clamp-2 group-hover:text-cyan-400 transition-colors">{cert.title}</h3>
        <p className="text-xs text-white/65 line-clamp-1">{cert.organization}</p>
      </div>
      <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-white/40">{cert.date}</p>
    </div>
  </button>
);

const Certificates = () => {
  const { data } = useData();
  const certificates = data.certificates;
  const [active, setActive] = useState(null);

  const trackRef = useRef(null);
  const pausedRef = useRef(false);
  const rafRef = useRef(null);
  const resumeTimeoutRef = useRef(null);

  // Duplicate the list once so the track can loop seamlessly.
  const ordered = [...certificates].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
  const loopList = [...ordered, ...ordered];

  useEffect(() => {
    const track = trackRef.current;
    if (!track || ordered.length === 0) return;

    const speed = 0.6; // px per frame, restrained pace

    const step = () => {
      if (!pausedRef.current) {
        track.scrollLeft += speed;
        const singleSetWidth = track.scrollWidth / 2;
        if (singleSetWidth > 0 && track.scrollLeft >= singleSetWidth) {
          track.scrollLeft -= singleSetWidth;
        }
      }
      rafRef.current = requestAnimationFrame(step);
    };
    rafRef.current = requestAnimationFrame(step);

    return () => cancelAnimationFrame(rafRef.current);
  }, [ordered.length]);

  // Only pause while the visitor is actively dragging/scrolling the row —
  // NOT just because the mouse happens to be resting over it (this row
  // spans almost the full page width, so a hover-only pause made the
  // animation look permanently frozen).
  const pauseTemporarily = (ms = 1600) => {
    pausedRef.current = true;
    window.clearTimeout(resumeTimeoutRef.current);
    resumeTimeoutRef.current = window.setTimeout(() => {
      pausedRef.current = false;
    }, ms);
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onUserScroll = () => pauseTemporarily();
    track.addEventListener('wheel', onUserScroll, { passive: true });
    track.addEventListener('touchmove', onUserScroll, { passive: true });
    track.addEventListener('pointerdown', onUserScroll);
    return () => {
      track.removeEventListener('wheel', onUserScroll);
      track.removeEventListener('touchmove', onUserScroll);
      track.removeEventListener('pointerdown', onUserScroll);
    };
  }, []);

  const scrollByAmount = (dir) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: dir * 320, behavior: 'smooth' });
    pauseTemporarily(2200);
  };

  return (
    <section id="certificates" className="relative w-full bg-[#0b0b0b] text-white py-24 select-none overflow-hidden">
      <div className="absolute bottom-0 left-1/4 w-[450px] h-[450px] bg-cyan-500/10 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute top-10 right-1/4 w-[400px] h-[400px] bg-red-500/10 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="relative z-10 max-w-6xl mx-auto w-full px-6 md:px-12 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-black/80 backdrop-blur-xl border border-cyan-400/30 text-[11px] font-mono uppercase tracking-widest text-white shadow-xl">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping"></span>
              <span className="text-cyan-400 font-bold">05</span>
              <span className="text-white/40">|</span>
              <span>CERTIFICATES & ACHIEVEMENTS</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight leading-tight">
              PROOF OF <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-red-500 to-red-700">LEARNING.</span>
            </h2>
          </div>
          <p className="text-white/40 text-xs font-mono max-w-xs">
            {ordered.length} certificates — scrolling automatically. Scroll, drag, or use the arrows to browse.
          </p>
        </div>
      </div>

      <div className="relative mt-10">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 md:w-32 z-20 bg-gradient-to-r from-[#0b0b0b] to-transparent"></div>
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 md:w-32 z-20 bg-gradient-to-l from-[#0b0b0b] to-transparent"></div>

        <div
          ref={trackRef}
          className="flex gap-5 overflow-x-auto px-6 md:px-12 pb-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          {loopList.map((cert, idx) => (
            <CertCard key={`${cert.id}-${idx}`} cert={cert} onOpen={setActive} />
          ))}
        </div>

        <div className="flex items-center justify-center gap-3 mt-6">
          <button
            type="button"
            onClick={() => scrollByAmount(-1)}
            aria-label="Scroll certificates left"
            className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 border border-white/15 text-white hover:border-cyan-400/50 hover:text-cyan-400 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount(1)}
            aria-label="Scroll certificates right"
            className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 border border-white/15 text-white hover:border-cyan-400/50 hover:text-cyan-400 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400"
          >
            →
          </button>
        </div>
      </div>

      <CertificateModal certificate={active} onClose={() => setActive(null)} />
    </section>
  );
};

export default Certificates;