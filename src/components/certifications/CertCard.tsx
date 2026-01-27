import React from 'react';
import { motion } from 'framer-motion';
import { Award, Calendar, ExternalLink } from 'lucide-react';
import { Button } from '../ui/Button';
interface CertProps {
  title: string;
  issuer: string;
  date: string;
  image: string;
  link: string;
  index: number;
}
export function CertCard({
  title,
  issuer,
  date,
  image,
  link,
  index
}: CertProps) {
  return <motion.div initial={{
    opacity: 0,
    scale: 0.95
  }} whileInView={{
    opacity: 1,
    scale: 1
  }} viewport={{
    once: true
  }} transition={{
    delay: index * 0.1,
    duration: 0.5
  }} className="bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-sm border border-slate-200 dark:border-slate-700 hover:shadow-lg transition-all duration-300">
      <div className="h-40 overflow-hidden relative">
        <img src={image} alt={title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
          <div className="bg-white/90 dark:bg-slate-900/90 p-2 rounded-lg backdrop-blur-sm">
            <Award className="text-teal-600 dark:text-teal-400" size={24} />
          </div>
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 line-clamp-2 min-h-[3.5rem]">
          {title}
        </h3>

        <div className="flex items-center justify-between text-sm text-slate-500 dark:text-slate-400 mb-6">
          <span>{issuer}</span>
          <div className="flex items-center gap-1">
            <Calendar size={15} />
            <span>{date}</span>
          </div>
        </div>
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full"
        >
          <Button variant="outline" size="sm" className="w-full">
            View Certificate <ExternalLink size={14} className="ml-2" />
          </Button>
        </a>
      </div>
    </motion.div>;
}