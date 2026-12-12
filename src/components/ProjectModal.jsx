import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ProjectModal = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} details`}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="absolute inset-0 bg-black/85 backdrop-blur-md" onClick={onClose}></div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="relative z-10 w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-[#141414] border border-white/15 rounded-3xl shadow-[0_40px_100px_rgba(0,0,0,0.9)] p-6 md:p-10"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center rounded-full bg-white/5 border border-white/15 text-white hover:bg-red-600 hover:border-red-600 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-500"
            >
              ✕
            </button>

            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-mono uppercase tracking-widest text-red-500 bg-red-600/10 border border-red-600/25 px-2.5 py-1 rounded">
                  {project.category}
                </span>
                {project.featured && (
                  <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-400 bg-cyan-400/10 border border-cyan-400/25 px-2.5 py-1 rounded">
                    Featured
                  </span>
                )}
              </div>

              <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight">{project.title}</h3>
              <p className="text-sm md:text-base text-white/70 font-light leading-relaxed">{project.description}</p>

              {project.technologies?.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="text-xs font-mono text-white/80 bg-white/5 border border-white/10 px-3 py-1 rounded">
                      {tech}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap gap-3 pt-4 border-t border-white/10">
                {project.github ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded bg-white text-black font-bold text-xs uppercase tracking-widest hover:bg-red-600 hover:text-white transition-colors"
                  >
                    View Code
                  </a>
                ) : (
                  <span className="px-5 py-2.5 rounded bg-white/5 text-white/40 border border-white/10 font-bold text-xs uppercase tracking-widest">
                    Link not added yet
                  </span>
                )}
                {project.live ? (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded bg-transparent border border-red-600/60 text-white font-bold text-xs uppercase tracking-widest hover:bg-red-600/10 transition-colors"
                  >
                    Live Demo
                  </a>
                ) : (
                  <span className="px-5 py-2.5 rounded bg-white/5 text-white/40 border border-white/10 font-bold text-xs uppercase tracking-widest">
                    Live demo not added yet
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
