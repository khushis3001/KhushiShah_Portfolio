import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS_DATA } from '../data';
import { Project } from '../types';
import { Github, ExternalLink, Sparkles, Folder, ArrowRight, X, Star } from 'lucide-react';

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Web Development' | 'AI/ML' | 'Software Engineering'>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories: ('All' | 'Web Development' | 'AI/ML' | 'Software Engineering')[] = [
    'All',
    'Web Development',
    'AI/ML',
    'Software Engineering'
  ];

  const filteredProjects = selectedCategory === 'All'
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter(proj => proj.category === selectedCategory);

  return (
    <section id="projects" className="relative py-24 px-4 overflow-hidden">
      {/* Background glow spot */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] rounded-full bg-indigo-600/10 glow-spot" />
      
      <div className="relative z-10 w-full max-w-5xl mx-auto">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-3 py-1 rounded-full glass-panel-light text-xs font-semibold text-violet-300 border border-violet-500/20 mb-3"
          >
            My Creations
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-display font-black tracking-tighter uppercase"
          >
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400">Projects</span>
          </motion.h2>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center items-center gap-2 md:gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 text-xs md:text-sm font-semibold tracking-wide rounded-full font-display cursor-pointer transition-all duration-300 ${
                selectedCategory === cat
                  ? 'text-white bg-gradient-to-r from-violet-600/80 to-fuchsia-600/80 border border-violet-400/30 shadow-[0_4px_12px_rgba(168,85,247,0.3)]'
                  : 'text-gray-400 hover:text-white glass-panel hover:bg-white/5 border border-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="glass-panel glass-card-hover rounded-2xl p-5 md:p-6 border-violet-500/10 flex flex-col justify-between h-[360px]"
              >
                <div>
                  {/* Top bar with folder icon & github */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="p-2.5 rounded-xl bg-violet-950/40 border border-violet-500/25 text-violet-400">
                      <Folder size={18} />
                    </div>
                    <div className="flex items-center gap-2">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 border border-transparent hover:border-violet-500/20 transition-all duration-300"
                        title="GitHub Repo"
                      >
                        <Github size={16} />
                      </a>
                    </div>
                  </div>

                  {/* Category and Title */}
                  <span className="text-[10px] font-mono text-fuchsia-400 tracking-widest uppercase font-bold">
                    {project.category}
                  </span>
                  <h3 className="font-display font-black text-lg text-white mt-1 mb-3 group-hover:text-violet-300 transition-colors">
                    {project.title}
                  </h3>

                  {/* Project description */}
                  <p className="text-xs text-gray-300/85 leading-relaxed line-clamp-4">
                    {project.description}
                  </p>
                </div>

                {/* Footer with stats / skills and call to action */}
                <div className="mt-6 pt-4 border-t border-white/5">
                  {project.stats && (
                    <div className="flex items-center gap-1 text-[10px] font-semibold text-emerald-400 mb-3 bg-emerald-950/10 w-max px-2.5 py-0.5 rounded border border-emerald-500/10 font-mono">
                      <Star size={10} className="fill-emerald-400" />
                      <span>{project.stats}</span>
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-2">
                    {/* First 3 technologies badges */}
                    <div className="flex flex-wrap gap-1.5 max-w-[70%]">
                      {project.tech.slice(0, 3).map((t) => (
                        <span
                          key={t}
                          className="text-[9px] font-mono font-bold text-violet-300 px-2 py-0.5 rounded bg-violet-950/30 border border-violet-500/10"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <button
                      onClick={() => setSelectedProject(project)}
                      className="text-xs font-semibold text-fuchsia-400 hover:text-fuchsia-300 flex items-center gap-1 cursor-pointer font-display transition-colors"
                    >
                      Details
                      <ArrowRight size={13} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Project details floating popup modal (Glassmorphic) */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Blur backdrop overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProject(null)}
                className="absolute inset-0 bg-black/60 backdrop-blur-md"
              />

              {/* Glass modal */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 15 }}
                transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                className="relative z-10 w-full max-w-lg glass-panel-heavy rounded-2xl p-6 md:p-8 border border-violet-500/30 shadow-2xl overflow-hidden"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>

                {/* Modal header details */}
                <span className="text-[10px] font-mono font-bold text-fuchsia-400 tracking-wider uppercase mb-1 block">
                  {selectedProject.category}
                </span>
                <h3 className="font-display font-black text-2xl text-white mb-4">
                  {selectedProject.title}
                </h3>

                {/* Sub-stats */}
                {selectedProject.stats && (
                  <div className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-400 bg-emerald-950/20 px-3 py-1 rounded-full border border-emerald-500/15 mb-4 font-mono">
                    <Sparkles size={11} className="text-emerald-400" />
                    <span>{selectedProject.stats}</span>
                  </div>
                )}

                <div className="space-y-4 text-sm text-gray-300 leading-relaxed mb-6 font-sans">
                  <p>{selectedProject.description}</p>
                  {selectedProject.longDescription && (
                    <p className="border-l-2 border-violet-500/40 pl-3.5 text-gray-400/95 italic">
                      {selectedProject.longDescription}
                    </p>
                  )}
                </div>

                {/* Technology listing */}
                <div className="mb-6">
                  <h4 className="text-[10px] uppercase font-bold tracking-widest text-gray-400 font-mono mb-2.5">
                    Built With Tech Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tech.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] font-semibold text-violet-300/90 px-3 py-1 rounded-lg bg-violet-950/30 border border-violet-500/10"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Social Actions buttons */}
                <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-semibold text-white bg-white/5 hover:bg-white/10 border border-white/5 hover:border-violet-500/20 transition-all duration-300"
                  >
                    <Github size={14} />
                    GitHub Repository
                  </a>
                  {selectedProject.liveUrl && (
                    <button
                      onClick={() => alert(`This is a mock link for demo project "${selectedProject.title}". In production, it routes to actual hosted URL!`)}
                      className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 transition-all duration-300 cursor-pointer"
                    >
                      <ExternalLink size={14} />
                      Live Preview
                    </button>
                  )}
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
