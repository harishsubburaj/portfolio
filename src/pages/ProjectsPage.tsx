import React, { useState } from 'react';
import { PageLayout } from '../components/layout/PageLayout';
import { ProjectCard } from '../components/projects/ProjectCard';
import { ProjectFilter } from '../components/projects/ProjectFilter';
import { projects } from '../utils/data';
import { motion, AnimatePresence } from 'framer-motion';
export function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ['All', ...Array.from(new Set(projects.map(p => p.category)))];
  const filteredProjects = activeCategory === 'All' ? projects : projects.filter(p => p.category === activeCategory);
  return <PageLayout className="pt-24 pb-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
            Featured Projects
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            A selection of projects that demonstrate my skills in web
            development, AI, and data analytics.
          </p>
        </div>

        <ProjectFilter categories={categories} activeCategory={activeCategory} onSelect={setActiveCategory} />

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => <ProjectCard key={project.id} {...project} index={index} />)}
          </AnimatePresence>
        </motion.div>
      </div>
    </PageLayout>;
}