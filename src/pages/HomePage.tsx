import React from 'react';
import { Briefcase, Code, Cpu, User, Send } from 'lucide-react';
import { Hero } from '../components/home/Hero';
import { DashboardCard } from '../components/home/DashboardCard';
import { PageLayout } from '../components/layout/PageLayout';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';
export function HomePage() {
  return <PageLayout>
      <Hero />

      <section className="py-20 bg-slate-50 dark:bg-slate-900/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Explore My World
            </h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Navigate through my professional journey, technical skills, and
              portfolio highlights.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <DashboardCard title="About Me" description="My background, education, and professional philosophy." icon={User} path="/about" color="bg-blue-500" delay={0.1} />
            <DashboardCard title="Skills" description="Technical stack, tools, and proficiencies." icon={Code} path="/skills" color="bg-teal-500" delay={0.2} />
            <DashboardCard title="Experience" description="Professional timeline and career highlights." icon={Briefcase} path="/experience" color="bg-purple-500" delay={0.3} />
            <DashboardCard title="Projects" description="Showcase of my best work and contributions." icon={Cpu} path="/projects" color="bg-orange-500" delay={0.4} />
          </div>
        </div>
      </section>

      <section className="py-24 bg-white dark:bg-slate-900">
        <div className="container mx-auto px-4 md:px-6">
          <div className="bg-slate-900 dark:bg-slate-800 rounded-3xl p-8 md:p-16 text-center relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 opacity-20">
              <div className="absolute top-0 left-0 w-64 h-64 bg-teal-500 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
              <div className="absolute bottom-0 right-0 w-64 h-64 bg-blue-500 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
            </div>

            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                Ready to launch your next project?
              </h2>
              <p className="text-slate-300 text-lg max-w-2xl mx-auto mb-10">
                I'm currently available for freelance work and full-time
                opportunities. Let's discuss how I can contribute to your team's
                success.
              </p>
              <Link to="/contact">
                <Button size="lg" className="bg-teal-500 hover:bg-teal-400 text-white border-none">
                  Let's Talk <Send className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>;
}