import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, BoxIcon } from 'lucide-react';
interface DashboardCardProps {
  title: string;
  description: string;
  icon: BoxIcon;
  path: string;
  color: string;
  delay?: number;
}
export function DashboardCard({
  title,
  description,
  icon: Icon,
  path,
  color,
  delay = 0
}: DashboardCardProps) {
  return <motion.div initial={{
    opacity: 0,
    y: 20
  }} whileInView={{
    opacity: 1,
    y: 0
  }} viewport={{
    once: true
  }} transition={{
    delay,
    duration: 0.5
  }}>
      <Link to={path} className="block group h-full">
        <div className="h-full p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 relative overflow-hidden">
          <div className={`absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity ${color}`}>
            <Icon size={100} />
          </div>

          <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${color} bg-opacity-10 dark:bg-opacity-20`}>
            <Icon className={`w-6 h-6 ${color.replace('bg-', 'text-')}`} />
          </div>

          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
            {title}
          </h3>

          <p className="text-slate-600 dark:text-slate-400 mb-6 line-clamp-2">
            {description}
          </p>

          <div className="flex items-center text-sm font-medium text-teal-600 dark:text-teal-400 group-hover:translate-x-2 transition-transform">
            Explore <ArrowRight className="ml-1 w-4 h-4" />
          </div>
        </div>
      </Link>
    </motion.div>;
}