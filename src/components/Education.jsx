import { motion } from 'framer-motion';
import { useData } from '../context/DataContext';

const Education = () => {
  const { data } = useData();
  const education = data.education;

  if (!education.length) return null;

  return (
    <section id="education" className="relative w-full bg-[#0b0b0b] text-white py-24 px-6 md:px-12 select-none overflow-hidden border-t border-white/5">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="relative z-10 max-w-5xl mx-auto w-full space-y-14">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-black/80 backdrop-blur-xl border border-red-600/40 text-[11px] font-mono uppercase tracking-widest text-white shadow-xl">
            <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-ping"></span>
            <span className="text-red-500 font-bold">03</span>
            <span className="text-white/40">|</span>
            <span>EDUCATION</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight leading-tight">
            ACADEMIC <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-red-500 to-red-700">
              TIMELINE.
            </span>
          </h2>
        </div>

        <div className="relative pl-8 md:pl-12">
          <div className="absolute left-0 top-2 bottom-2 w-px bg-gradient-to-b from-red-600 via-white/20 to-transparent"></div>

          <div className="space-y-10">
            {education.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6, ease: 'easeOut', delay: index * 0.1 }}
                className="relative"
              >
                <span className="absolute -left-[38px] md:-left-[54px] top-1.5 w-3 h-3 rounded-full bg-red-600 shadow-[0_0_15px_#E50914] ring-4 ring-[#0b0b0b]"></span>
                <div className="p-6 md:p-8 bg-[#141414]/90 border border-white/10 rounded-2xl hover:border-red-600/50 transition-colors duration-300 shadow-xl">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <h3 className="text-lg md:text-xl font-black text-white tracking-tight">{item.degree}</h3>
                    <span className="text-xs font-mono text-red-500 bg-red-600/10 border border-red-600/25 px-2.5 py-1 rounded">{item.period}</span>
                  </div>
                  <p className="text-sm text-white/70 font-medium mb-2">{item.institution}</p>
                  {item.description && <p className="text-sm text-white/60 font-light leading-relaxed">{item.description}</p>}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
