import React from 'react';
import { motion } from 'framer-motion';
interface SkillBarProps {
  name: string;
  level: number;
  delay?: number;
}
export function SkillBar({
  name,
  level,
  delay = 0
}: SkillBarProps) {
  return <div className="mb-6">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
          {name}
        </span>
        <span className="text-xs font-semibold text-teal-600 dark:text-teal-400">
          {level}%
        </span>
      </div>
      <div className="h-2.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
        <motion.div initial={{
        width: 0
      }} whileInView={{
        width: `${level}%`
      }} viewport={{
        once: true
      }} transition={{
        duration: 1,
        delay,
        ease: 'easeOut'
      }} className="h-full bg-teal-600 rounded-full relative">
          <div className="absolute inset-0 bg-white/20 animate-pulse" />
        </motion.div>
      </div>
    </div>;
}