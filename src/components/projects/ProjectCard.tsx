import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import { Button } from '../ui/Button';
interface ProjectProps {
  title: string;
  description: string;
  image: string;
  tags: string[];
  githubUrl: string;
  liveUrl: string;
  category: string;
  index: number;
}
export function ProjectCard({
  title,
  description,
  image,
  tags,
  githubUrl,
  liveUrl,
  category,
  index
}: ProjectProps) {
  return <motion.div initial={{
    opacity: 0,
    y: 20
  }} whileInView={{
    opacity: 1,
    y: 0
  }} viewport={{
    once: true
  }} transition={{
    delay: index * 0.1,
    duration: 0.5
  }} className="group bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-sm border border-slate-200 dark:border-slate-700 hover:shadow-xl transition-all duration-300 flex flex-col h-full">
      <div className="relative overflow-hidden h-48">
        <div className="absolute top-4 left-4 z-10">
          <span className="px-3 py-1 bg-black/70 backdrop-blur-sm text-white text-xs rounded-full font-medium">
            {category}
          </span>
        </div>
        <img src={image} alt={title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
          {title}
        </h3>
        <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 flex-grow line-clamp-3">
          {description}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {tags.map(tag => <span key={tag} className="px-2 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs rounded-md">
              {tag}
            </span>)}
        </div>

        <div className="flex items-center gap-3 mt-auto">
          <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="flex-1">
            <Button size="sm" className="w-full">
              <ExternalLink size={16} className="mr-2" />
              Live Demo
            </Button>
          </a>
          <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="flex-1">
            <Button variant="outline" size="sm" className="w-full">
              <Github size={16} className="mr-2" />
              Code
            </Button>
          </a>
        </div>
      </div>
    </motion.div>;
}