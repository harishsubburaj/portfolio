import React from 'react';
import { PageLayout } from '../components/layout/PageLayout';
import { CertCard } from '../components/certifications/CertCard';
import { certifications } from '../utils/data';
import { motion } from 'framer-motion';
import { Award, Trophy, Star } from 'lucide-react';
export function CertificationsPage() {
  return <PageLayout className="pt-24 pb-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
            Certifications & Awards
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Continuous learning and professional recognition.
          </p>
        </div>

        {/* Achievement Counters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {[{
          icon: Award,
          label: 'Professional Certifications',
          value: '15+',
          color: 'text-blue-500'
        }, {
          icon: Trophy,
          label: 'Mini Project Expo Won',
          value: '1',
          color: 'text-yellow-500'
        }, {
          icon: Star,
          label: 'Tech Meetup Contribs',
          value: '15+',
          color: 'text-purple-500'
        }].map((item, i) => <motion.div key={i} initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          delay: i * 0.1
        }} className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 flex items-center gap-4">
              <div className={`p-3 rounded-full bg-slate-100 dark:bg-slate-700 ${item.color}`}>
                <item.icon size={24} />
              </div>
              <div>
                <div className="text-2xl font-bold text-slate-900 dark:text-white">
                  {item.value}
                </div>
                <div className="text-sm text-slate-500 dark:text-slate-400">
                  {item.label}
                </div>
              </div>
            </motion.div>)}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certifications.map((cert, index) => <CertCard key={cert.id} {...cert} index={index} />)}
        </div>
      </div>
    </PageLayout>;
}