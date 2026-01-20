import React from 'react';
import { PageLayout } from '../components/layout/PageLayout';
import { SkillCategory } from '../components/skills/SkillCategory';
import { skills } from '../utils/data';
export function SkillsPage() {
  return <PageLayout className="pt-24 pb-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
            Technical Proficiency
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            A comprehensive overview of my technical skills and tools I use to
            build digital products.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {skills.map((category, index) => <SkillCategory key={category.category} title={category.category} icon={category.icon} skills={category.items} index={index} />)}
        </div>
      </div>
    </PageLayout>;
}