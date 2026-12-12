import { motion } from 'framer-motion';
import { useData } from '../context/DataContext';

const CaseStudy = () => {
  const { data } = useData();
  const cs = data.caseStudy;

  return (
    <section className="relative w-full bg-gradient-to-b from-[#050505] via-[#0d0304] to-[#050505] text-white py-24 px-6 md:px-12 select-none overflow-hidden border-y border-red-600/10">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-red-600/10 rounded-full blur-[180px] pointer-events-none"></div>

      <div className="relative z-10 max-w-5xl mx-auto w-full space-y-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded bg-black/80 backdrop-blur-2xl border border-red-600/40 text-xs font-mono uppercase tracking-widest text-white shadow-2xl">
            <span className="w-2 h-2 rounded-full bg-red-600 animate-ping"></span>
            <span className="text-red-500 font-bold">{cs.kicker}</span>
          </div>
          <h2 className="text-3xl md:text-6xl font-black tracking-tighter text-white leading-tight">{cs.headline}</h2>
          <p className="text-sm font-mono uppercase tracking-widest text-white/40">{cs.projectTitle}</p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-base md:text-lg text-white/75 font-light leading-relaxed max-w-3xl"
        >
          {cs.description}
        </motion.p>

        {/* Process steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cs.process.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="p-6 md:p-8 bg-[#141414]/90 border border-white/10 rounded-2xl hover:border-red-600/50 transition-colors duration-300 shadow-xl"
            >
              <span className="text-3xl font-mono font-black text-red-600/70">{step.step}</span>
              <p className="mt-3 text-sm md:text-base text-white/85 font-medium leading-snug">{step.title}</p>
            </motion.div>
          ))}
        </div>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2">
          {cs.technologies.map((tech) => (
            <span key={tech} className="text-xs font-mono text-white/80 bg-white/5 border border-white/10 px-3 py-1.5 rounded">
              {tech}
            </span>
          ))}
        </div>

        {/* How I approached it */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="p-6 md:p-10 bg-[#141414]/90 border border-white/10 rounded-3xl shadow-2xl"
        >
          <h3 className="text-xs font-mono uppercase tracking-widest text-red-500 font-bold mb-5">How I Approached It</h3>
          <ul className="space-y-3">
            {cs.approach.map((point) => (
              <li key={point} className="flex items-start gap-3 text-sm md:text-base text-white/75 font-light leading-relaxed">
                <span className="text-red-500 font-bold mt-0.5">&#8250;</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
};

export default CaseStudy;
