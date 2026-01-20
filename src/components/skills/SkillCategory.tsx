import React from 'react';
import { motion } from 'framer-motion';
import { SkillBar } from './SkillBar';
import { BoxIcon } from 'lucide-react';
interface SkillItem {
  name: string;
  level: number;
}
interface SkillCategoryProps {
  title: string;
  icon: BoxIcon;
  skills: SkillItem[];
  index: number;
}
export function SkillCategory({
  title,
  icon: Icon,
  skills,
  index
}: SkillCategoryProps) {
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
  }} className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-teal-50 dark:bg-teal-900/30 rounded-lg text-teal-600 dark:text-teal-400">
          <Icon size={24} />
        </div>
        <h3 className="text-xl font-bold text-slate-900 dark:text-white">
          {title}
        </h3>
      </div>

      <div>
        {skills.map((skill, i) => <SkillBar key={skill.name} name={skill.name} level={skill.level} delay={0.2 + i * 0.1} />)}
      </div>
    </motion.div>;
}