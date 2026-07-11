import React from 'react';
import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface SkillItem {
  name: string;
}

interface SkillCategoryProps {
  title: string;
  icon: LucideIcon;
  skills: SkillItem[];
  index: number;
}

export function SkillCategory({
  title,
  icon: Icon,
  skills,
  index,
}: SkillCategoryProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        delay: index * 0.1,
        duration: 0.5,
      }}
      className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700"
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-teal-50 dark:bg-teal-900/30 rounded-lg text-teal-600 dark:text-teal-400">
          <Icon size={24} />
        </div>

        <h3 className="text-xl font-bold text-slate-900 dark:text-white">
          {title}
        </h3>
      </div>

      {/* Skills */}
      <div className="space-y-3">
        {skills.map((skill) => (
          <div
            key={skill.name}
            className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-700 transition hover:bg-teal-50 dark:hover:bg-slate-700"
          >
            <div className="w-2.5 h-2.5 rounded-full bg-teal-500"></div>

            <span className="text-slate-700 dark:text-slate-300 font-medium">
              {skill.name}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}