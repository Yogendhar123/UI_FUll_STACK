import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowUpRight, ExternalLink, Search, Sparkles, Layers3 } from 'lucide-react';
import { enterpriseProjects, personalProjects, tagColorMap } from '../constants';
import civicImage from '../assests/projects/civic.svg';
import insuranceImage from '../assests/projects/insurance.svg';
import analyticsImage from '../assests/projects/analytics.svg';
import foodImage from '../assests/projects/food.svg';
import telecomImage from '../assests/projects/telecom.svg';
import agenticImage from '../assests/projects/agentic.svg';
import waterImage from '../assests/projects/water.svg';
import tenderImage from '../assests/projects/tender.svg';
import cloudImage from '../assests/projects/cloud.svg';
import educationImage from '../assests/projects/education.svg';
import logisticsImage from '../assests/projects/logistics.svg';
import documentsImage from '../assests/projects/documents.svg';
import financeImage from '../assests/projects/finance.svg';

const enterpriseVisuals = [civicImage, insuranceImage, analyticsImage, foodImage, telecomImage, agenticImage, waterImage, tenderImage, cloudImage];
const personalVisuals = [educationImage, logisticsImage, documentsImage, financeImage];

interface ProjectCardProps {
  project: typeof enterpriseProjects[number];
  image: string;
  index: number;
  type: 'Enterprise' | 'Personal';
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, image, index, type }) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.08 });
  const hasLiveLink = Boolean(project.source_code_link && project.source_code_link !== '#');

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
      transition={{ delay: Math.min(index * 0.055, 0.28), duration: 0.48, ease: 'easeOut' }}
      whileHover={{ y: -7 }}
      className="project-card group flex h-full flex-col overflow-hidden rounded-[1.35rem] border border-gray-200/80 bg-white shadow-[0_12px_35px_rgba(20,25,35,0.06)] transition-shadow duration-300 hover:shadow-[0_22px_55px_rgba(20,25,35,0.14)] dark:border-dark-border dark:bg-dark-card dark:shadow-black/10 dark:hover:shadow-black/30"
    >
      <div className="project-visual relative overflow-hidden">
        <img src={image} alt={`${project.name} visual`} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.045]" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/5" />
        <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/35 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-md">{type}</span>
        {hasLiveLink && <span className="absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-black/30 text-white backdrop-blur-md transition-all group-hover:rotate-45 group-hover:bg-primary-500 group-hover:text-on-accent"><ArrowUpRight size={17} /></span>}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-3 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-primary-600 dark:text-primary-400">
          <span className="h-1.5 w-1.5 rounded-full bg-primary-500" /> Selected work
        </div>
        <h3 className="mb-3 text-[1.08rem] font-semibold leading-snug text-gray-900 transition-colors group-hover:text-primary-600 dark:text-white dark:group-hover:text-primary-400">{project.name}</h3>
        <p className="mb-5 flex-1 text-sm leading-6 text-gray-600 dark:text-gray-400">{project.description}</p>
        <div className="mb-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => {
            const colorScheme = tagColorMap[tag.color as keyof typeof tagColorMap] || tagColorMap.blue;
            return <span key={`${tag.name}-${tag.color}`} className={`rounded-full px-2.5 py-1 text-[10px] font-semibold tracking-wide ${colorScheme.bg} ${colorScheme.text} ${colorScheme.darkBg} ${colorScheme.darkText}`}>{tag.name}</span>;
          })}
        </div>
        {hasLiveLink ? (
          <a href={project.source_code_link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border-t border-gray-100 pt-4 text-xs font-semibold text-gray-700 transition-colors hover:text-primary-600 dark:border-dark-border dark:text-gray-300 dark:hover:text-primary-400">
            Explore project <ExternalLink size={13} />
          </a>
        ) : (
          <div className="border-t border-gray-100 pt-4 text-[11px] font-medium text-gray-400 dark:border-dark-border dark:text-gray-500">Enterprise delivery · Details available on request</div>
        )}
      </div>
    </motion.article>
  );
};

export const Projects: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'enterprise' | 'personal'>('enterprise');
  const [searchTerm, setSearchTerm] = useState('');
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.12 });
  const currentProjects = activeTab === 'enterprise' ? enterpriseProjects : personalProjects;
  const currentImages = activeTab === 'enterprise' ? enterpriseVisuals : personalVisuals;
  const filteredProjects = useMemo(() => currentProjects.map((project, index) => ({ project, image: currentImages[index] })).filter(({ project }) => `${project.name} ${project.description} ${project.tags.map((tag) => tag.name).join(' ')}`.toLowerCase().includes(searchTerm.toLowerCase())), [currentProjects, currentImages, searchTerm]);

  return (
    <section id="projects" className="section-shell py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-10 lg:px-14">
        <motion.div ref={ref} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }} transition={{ duration: 0.55 }} className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="section-kicker"><Sparkles size={13} /> BUILDING WITH PURPOSE</div>
            <h2 className="mt-4 text-3xl font-display font-bold tracking-tight text-gray-900 dark:text-white md:text-5xl">Selected <span className="gradient-text">work</span></h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-gray-600 dark:text-gray-400">A cross-section of enterprise platforms and independent builds spanning full-stack engineering, cloud, analytics and applied AI.</p>
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400"><Layers3 size={15} /> {enterpriseProjects.length + personalProjects.length} projects across multiple domains</div>
        </motion.div>

        <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-gray-200/80 bg-gray-50/80 p-3 dark:border-dark-border dark:bg-dark-surface/60 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {[{ id: 'enterprise' as const, label: 'Enterprise', count: enterpriseProjects.length }, { id: 'personal' as const, label: 'Personal builds', count: personalProjects.length }].map((tab) => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`rounded-xl px-4 py-2.5 text-xs font-semibold transition-all ${activeTab === tab.id ? 'bg-gray-900 text-white shadow-md dark:bg-primary-500 dark:text-on-accent' : 'text-gray-600 hover:bg-white dark:text-gray-400 dark:hover:bg-dark-card'}`}>
                {tab.label}<span className={`ml-2 rounded-md px-1.5 py-0.5 text-[10px] ${activeTab === tab.id ? 'bg-white/15' : 'bg-gray-200 dark:bg-dark-border'}`}>{tab.count}</span>
              </button>
            ))}
          </div>
          <label className="flex min-w-0 items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-gray-500 focus-within:border-primary-500 dark:border-dark-border dark:bg-dark-card sm:w-64">
            <Search size={15} />
            <input value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} placeholder="Search projects or stack..." className="w-full bg-transparent text-xs text-gray-800 outline-none placeholder:text-gray-400 dark:text-gray-100" aria-label="Search projects" />
          </label>
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={activeTab + searchTerm} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.24 }} className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {filteredProjects.map(({ project, image }, index) => <ProjectCard key={project.name} project={project} image={image} index={index} type={activeTab === 'enterprise' ? 'Enterprise' : 'Personal'} />)}
          </motion.div>
        </AnimatePresence>
        {filteredProjects.length === 0 && <div className="rounded-2xl border border-dashed border-gray-300 py-14 text-center text-sm text-gray-500 dark:border-dark-border dark:text-gray-400">No projects match “{searchTerm}”. Try another keyword.</div>}
      </div>
    </section>
  );
};
