import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, Calendar, ChevronDown, ChevronUp } from 'lucide-react';
import { cn } from '../../utils/cn';
interface ExperienceProps {
  role: string;
  company: string;
  period: string;
  description: string;
  technologies: string[];
  achievements: string[];
  index: number;
}
export function ExperienceCard({
  role,
  company,
  period,
  description,
  technologies,
  achievements,
  index
}: ExperienceProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  return <motion.div initial={{
    opacity: 0,
    x: -20
  }} whileInView={{
    opacity: 1,
    x: 0
  }} viewport={{
    once: true
  }} transition={{
    delay: index * 0.1,
    duration: 0.5
  }} className="relative pl-8 md:pl-0">
      {/* Timeline Line (Desktop) */}
      <div className="hidden md:block absolute left-[50%] top-0 bottom-0 w-0.5 bg-slate-200 dark:bg-slate-700 -translate-x-1/2" />

      {/* Timeline Dot (Desktop) */}
      <div className="hidden md:block absolute left-[50%] top-6 w-4 h-4 bg-teal-600 rounded-full border-4 border-white dark:border-slate-900 -translate-x-1/2 z-10" />

      {/* Timeline Line (Mobile) */}
      <div className="md:hidden absolute left-2 top-0 bottom-0 w-0.5 bg-slate-200 dark:bg-slate-700" />
      <div className="md:hidden absolute left-2 top-6 w-3 h-3 bg-teal-600 rounded-full -translate-x-[5px]" />

      <div className={cn('md:w-[45%] mb-8 relative', index % 2 === 0 ? 'md:ml-auto md:pl-8' : 'md:mr-auto md:pr-8 md:text-right')}>
        <div className={cn('bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 cursor-pointer hover:shadow-md transition-shadow', isExpanded ? 'ring-2 ring-teal-500 dark:ring-teal-400' : '')} onClick={() => setIsExpanded(!isExpanded)}>
          <div className={cn('flex flex-col gap-1', index % 2 !== 0 ? 'md:items-end' : '')}>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              {role}
            </h3>
            <div className="flex items-center gap-2 text-teal-600 dark:text-teal-400 font-medium">
              <Briefcase size={16} />
              <span>{company}</span>
            </div>
            <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-sm mb-4">
              <Calendar size={14} />
              <span>{period}</span>
            </div>
          </div>

          <p className="text-slate-600 dark:text-slate-300 mb-4">
            {description}
          </p>

          <div className={cn('flex flex-wrap gap-2 mb-4', index % 2 !== 0 ? 'md:justify-end' : '')}>
            {technologies.slice(0, 3).map(tech => <span key={tech} className="px-2 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs rounded-md">
                {tech}
              </span>)}
            {technologies.length > 3 && <span className="px-2 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs rounded-md">
                +{technologies.length - 3}
              </span>}
          </div>

          <div className={cn('flex items-center text-teal-600 dark:text-teal-400 text-sm font-medium mt-2', index % 2 !== 0 ? 'md:justify-end' : '')}>
            {isExpanded ? <>
                Show Less <ChevronUp size={16} className="ml-1" />
              </> : <>
                View Details <ChevronDown size={16} className="ml-1" />
              </>}
          </div>

          <AnimatePresence>
            {isExpanded && <motion.div initial={{
            height: 0,
            opacity: 0
          }} animate={{
            height: 'auto',
            opacity: 1
          }} exit={{
            height: 0,
            opacity: 0
          }} className="overflow-hidden">
                <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-700 text-left">
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-2">
                    Key Achievements:
                  </h4>
                  <ul className="list-disc list-inside space-y-1 text-slate-600 dark:text-slate-300 text-sm">
                    {achievements.map((achievement, i) => <li key={i}>{achievement}</li>)}
                  </ul>

                  <h4 className="font-semibold text-slate-900 dark:text-white mt-4 mb-2">
                    Tech Stack:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {technologies.map(tech => <span key={tech} className="px-2 py-1 bg-teal-50 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 text-xs rounded-md border border-teal-100 dark:border-teal-800">
                        {tech}
                      </span>)}
                  </div>
                </div>
              </motion.div>}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>;
}