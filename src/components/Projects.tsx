import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionTitle, GlassCard, Button } from './ui/UI';
import { PROJECTS } from '../constants';
import { Project } from '../types';
import { X, ExternalLink, Github } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import SEO from './SEO';

const ProjectModal: React.FC<{ project: Project; onClose: () => void }> = ({ project, onClose }) => {
  const { t } = useLanguage();
  
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-deepSpace/90 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-[#0f1430] border border-white/10 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl relative"
      >
        <button onClick={onClose} className="absolute top-4 right-4 p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors z-10">
          <X size={20} />
        </button>

        <div className="relative h-64 md:h-80 w-full">
          <img 
            src={project.imageUrl} 
            alt={`${project.title} - ${project.category} Project`} 
            className="w-full h-full object-cover" 
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f1430] to-transparent" />
          <div className="absolute bottom-6 left-6 md:left-10">
            <span className="px-3 py-1 bg-nebula text-white text-xs font-bold rounded-full mb-2 inline-block shadow-lg shadow-nebula/50">
              {project.category}
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white">{project.title}</h2>
          </div>
        </div>

        <div className="p-6 md:p-10 grid md:grid-cols-3 gap-10">
          <div className="md:col-span-2 space-y-8">
            <div>
              <h3 className="text-xl font-bold mb-3 text-cosmic">Overview</h3>
              <p className="text-gray-300 leading-relaxed">{project.description}</p>
            </div>
            
            <div>
              <h3 className="text-xl font-bold mb-3 text-cosmic">{t('projects.card.features')}</h3>
              <ul className="space-y-2">
                {project.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-gray-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-nebula" /> {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div>
               <h3 className="text-xl font-bold mb-3 text-cosmic">{t('projects.card.challenge')}</h3>
               <p className="text-gray-300 italic border-l-2 border-white/10 pl-4">{project.challenge}</p>
            </div>
          </div>

          <div className="space-y-8">
             <GlassCard className="p-5">
                <h4 className="font-bold mb-4 text-white">{t('projects.card.techStack')}</h4>
                <div className="flex flex-wrap gap-2">
                   {project.techStack.map(tech => (
                     <span key={tech} className="text-xs px-2 py-1 bg-white/5 border border-white/10 rounded text-gray-300">{tech}</span>
                   ))}
                </div>
             </GlassCard>

             <div className="flex flex-col gap-3">
                <Button onClick={() => window.open(project.liveUrl, '_blank')} className="w-full justify-center">
                   Live Demo <ExternalLink size={16} className="ml-2" />
                </Button>
                <Button variant="outline" onClick={() => window.open(project.repoUrl, '_blank')} className="w-full justify-center">
                   View Code <Github size={16} className="ml-2" />
                </Button>
             </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Projects: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const { t } = useLanguage();

  const CATEGORIES = [
    { key: 'All', label: t('projects.filter.all') },
    { key: 'Web', label: t('projects.filter.web') },
    { key: 'Mobile', label: t('projects.filter.mobile') },
    { key: 'UI/UX', label: t('projects.filter.uiux') },
    { key: 'Backend', label: t('projects.filter.backend') },
    { key: 'Full-Stack', label: t('projects.filter.fullstack') },
  ];

  const filteredProjects = filter === 'All'
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === filter);

  return (
    <div className="pt-10">
      <SEO 
        title={t('nav.projects')} 
        description={t('projects.hero.description')} 
        keywords={t('seo.keywords')}
      />
      <div className="container mx-auto px-6 mb-20">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-cosmic uppercase tracking-widest text-sm font-bold mb-2 block"
          >
            {t('projects.hero.subtitle')}
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-display font-bold text-white relative inline-block"
          >
            {t('projects.hero.title')}
          </motion.h1>
        </div>
        <p className="text-center text-gray-400 text-lg max-w-3xl mx-auto mb-12">
          {t('projects.hero.description')}
        </p>
        
        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {CATEGORIES.map(cat => (
            <button
              key={cat.key}
              onClick={() => setFilter(cat.key)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                filter === cat.key 
                  ? 'bg-nebula text-white shadow-[0_0_15px_rgba(249,115,22,0.5)]' 
                  : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Masonry-ish Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                onClick={() => setSelectedProject(project)}
                className="cursor-pointer group relative rounded-xl overflow-hidden aspect-[4/3]"
              >
                <img 
                  src={project.imageUrl} 
                  alt={`${project.title} Preview`} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070a1e] via-[#070a1e]/40 to-transparent opacity-70 group-hover:opacity-85 transition-opacity duration-300" />
                
                {/* Tech Scanlines and Glowing Border */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:100%_8px] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute inset-0 border border-white/10 group-hover:border-cosmic/50 rounded-xl transition-colors duration-500 pointer-events-none z-20" />

                <div className="absolute bottom-0 left-0 p-6 w-full transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300 z-10">
                  <div className="text-cosmic text-xs font-bold uppercase tracking-wider mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                    {project.category}
                  </div>
                  <h3 className="text-2xl font-display font-bold text-white mb-2">{project.title}</h3>
                  <div className="h-[2px] w-0 group-hover:w-full bg-gradient-to-r from-cosmic to-nebula transition-all duration-500" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Projects;
