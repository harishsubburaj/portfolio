import React from 'react';
import { motion } from 'framer-motion';
interface ProjectFilterProps {
  categories: string[];
  activeCategory: string;
  onSelect: (category: string) => void;
}
export function ProjectFilter({
  categories,
  activeCategory,
  onSelect
}: ProjectFilterProps) {
  return <div className="flex flex-wrap justify-center gap-2 mb-12">
      {categories.map(category => <button key={category} onClick={() => onSelect(category)} className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors ${activeCategory === category ? 'text-white' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}`}>
          {activeCategory === category && <motion.div layoutId="activeFilter" className="absolute inset-0 bg-teal-600 rounded-full" transition={{
        type: 'spring',
        stiffness: 500,
        damping: 30
      }} />}
          <span className="relative z-10">{category}</span>
        </button>)}
    </div>;
}