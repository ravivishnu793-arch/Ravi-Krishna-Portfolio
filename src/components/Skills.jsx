import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useData } from '../context/DataContext';

const LEVELS = {
  Beginner: 1,
  Familiar: 2,
  Intermediate: 3,
  Advanced: 4,
  Expert: 5,
};
const MAX_LEVEL = 5;

const ProficiencyDots = ({ level }) => {
  const filled = LEVELS[level] || 0;
  return (
    <div className="flex items-center gap-1" aria-label={`Proficiency: ${level}`}>
      {Array.from({ length: MAX_LEVEL }).map((_, i) => (
        <span
          key={i}
          className={`w-1.5 h-1.5 rounded-full ${i < filled ? 'bg-red-500 shadow-[0_0_6px_#E50914]' : 'bg-white/15'}`}
        />
      ))}
    </div>
  );
};

const Skills = () => {
  const { data } = useData();
  const skills = data.skills;
  const categories = useMemo(() => ['All', ...Array.from(new Set(skills.map((s) => s.category)))], [skills]);
  const [active, setActive] = useState('All');

  const filtered = active === 'All' ? skills : skills.filter((s) => s.category === active);

  return (
    <section id="skills" className="relative w-full bg-[#0b0b0b] text-white py-24 px-6 md:px-12 select-none overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center z-0 pointer-events-none opacity-[0.05]">
        <h1 className="text-[22vw] md:text-[16vw] font-black uppercase tracking-tighter text-transparent leading-none" style={{ WebkitTextStroke: '2px rgba(229,9,20,0.6)' }}>
          SKILLS
        </h1>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto w-full space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-black/80 backdrop-blur-xl border border-red-600/40 text-[11px] font-mono uppercase tracking-widest text-white shadow-xl">
              <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-ping"></span>
              <span className="text-red-500 font-bold">SKILLS</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight leading-tight">
              WHAT I WORK <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-rose-600 to-red-700">WITH.</span>
            </h2>
          </div>
          <p className="text-white/50 text-xs md:text-sm font-mono max-w-xs">
            Filter by category. Levels reflect where I actually am — Familiar or Intermediate, not exaggerated.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActive(cat)}
              className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-widest border transition-all duration-300 ${
                active === cat
                  ? 'bg-red-600 border-red-600 text-white shadow-[0_0_20px_rgba(229,9,20,0.5)]'
                  : 'bg-white/5 border-white/10 text-white/60 hover:border-red-600/40 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((skill) => (
              <motion.div
                key={skill.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.25 }}
                className="p-5 rounded-2xl bg-[#141414]/90 border border-white/10 hover:border-red-600/50 transition-colors duration-300 shadow-lg flex flex-col gap-3"
              >
                <span className="text-[10px] font-mono uppercase tracking-widest text-white/40">{skill.category}</span>
                <h3 className="text-base font-bold text-white">{skill.name}</h3>
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-[10px] font-mono text-white/50">{skill.level}</span>
                  <ProficiencyDots level={skill.level} />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Skills;
