import React from 'react';
import { Download } from 'lucide-react';
import { PageLayout } from '../components/layout/PageLayout';
import { ExperienceCard } from '../components/experience/ExperienceCard';
import { Button } from '../components/ui/Button';
import { experience } from '../utils/data';
export function ExperiencePage() {
  return <PageLayout className="pt-24 pb-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-6">
          <div className="text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
              Work Experience
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-400">
              My professional journey and career milestones.
            </p>
          </div>
          <a href="/resume/Harish_Raj_Resume.pdf" download>
            <Button>
              <Download className="mr-2 h-4 w-4" />
              Download Resume
            </Button>
          </a>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="relative py-10">
            {experience.map((job, index) => <ExperienceCard key={job.id} role={job.role} company={job.company} period={job.period} description={job.description} technologies={job.technologies} achievements={job.achievements} index={index} />)}
          </div>
        </div>
      </div>
    </PageLayout>;
}