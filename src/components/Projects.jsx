import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { useData } from '../context/DataContext';
import ProjectModal from './ProjectModal';

const ProjectCard = ({ project, onOpen, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 70, scale: 0.88, rotateX: 10, rotateY: -8 }}
      whileInView={{ opacity: 1, y: 0, scale: 1, rotateX: 0, rotateY: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{
        duration: 0.7,
        delay: (index % 3) * 0.12,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{
        y: -8,
        scale: 1.02,
        rotateX: 2,
        rotateY: -2,
        transition: { duration: 0.25, ease: 'easeOut' },
      }}
      className="group relative rounded-3xl bg-[#141414]/90 border border-white/10 hover:border-red-600/60 shadow-xl hover:shadow-[0_25px_60px_rgba(229,9,20,0.15)] transition-all duration-500 overflow-hidden flex flex-col [transform-style:preserve-3d]"
    >
      {project.featured && (
        <span className="absolute top-4 right-4 z-20 px-2.5 py-1 bg-red-600 text-white text-[10px] font-black uppercase tracking-widest rounded shadow-[0_0_15px_rgba(229,9,20,0.6)]">
          Featured
        </span>
      )}

      <div className="p-6 flex flex-col gap-3 flex-1">
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center text-[10px] font-mono uppercase tracking-widest text-white/80 bg-white/5 border border-white/10 px-2 py-1 rounded-full">
            {project.category}
          </span>
          {project.featured && (
            <span className="text-[10px] font-mono uppercase tracking-widest text-red-500">Featured</span>
          )}
        </div>

        <h3 className="text-lg font-black text-white tracking-tight leading-snug group-hover:text-red-500 transition-colors">
          {project.title}
        </h3>
        <p className="text-xs text-white/60 font-light leading-relaxed line-clamp-3">{project.description}</p>

        {project.technologies?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-auto pt-2">
            {project.technologies.slice(0, project.id === 'pr-4' ? 6 : 4).map((tech) => (
              <span key={tech} className="text-[10px] font-mono text-white/70 bg-white/5 border border-white/10 px-2 py-0.5 rounded">
                {tech}
              </span>
            ))}
          </div>
        )}

        <div className="flex items-center gap-3 pt-3 border-t border-white/10 mt-2">
          {project.live ? (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="text-xs font-mono uppercase tracking-widest text-white hover:text-red-500 transition-colors"
            >
              View Project ↗
            </a>
          ) : null}
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="ml-auto text-xs font-mono uppercase tracking-widest text-red-500 hover:text-white transition-colors"
          >
            View Details →
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  const { data } = useData();
  const projects = data.projects;
  const [active, setActive] = useState(null);

  const featuredFirst = useMemo(
    () => [...projects].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0)),
    [projects]
  );

  return (
    <section id="projects" className="relative w-full bg-[#050505] text-white py-24 px-6 md:px-12 select-none overflow-hidden">
      <div className="absolute top-0 left-1/3 w-[500px] h-[500px] bg-red-600/10 rounded-full blur-[160px] pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto w-full space-y-12">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-black/80 backdrop-blur-xl border border-red-600/40 text-[11px] font-mono uppercase tracking-widest text-white shadow-xl">
            <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-ping"></span>
            <span className="text-red-500 font-bold">04</span>
            <span className="text-white/40">|</span>
            <span>PROJECTS</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight leading-tight">
            SELECTED <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-rose-600 to-red-700">WORK.</span>
          </h2>
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          variants={{
            hidden: {},
            show: {
              transition: {
                staggerChildren: 0.1,
              },
            },
          }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {featuredFirst.map((project, index) => (
            <ProjectCard key={project.id} project={project} onOpen={setActive} index={index} />
          ))}
        </motion.div>
      </div>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </section>
  );
};

export default Projects;
