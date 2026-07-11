import React from 'react';
import profile from "../components/assets/profile.jpg";
import { Download, GraduationCap, Heart, Target } from 'lucide-react';
import { PageLayout } from '../components/layout/PageLayout';
import { Button } from '../components/ui/Button';
import { motion } from 'framer-motion';
export function AboutPage() {
  return <PageLayout className="pt-24 pb-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
              About Me
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-400">
              Passionate about building software that improves lives.
            </p>
          </div>

          {/* Profile Section */}
          <div className="flex flex-col md:flex-row gap-12 items-center mb-20">
            <motion.div initial={{
            opacity: 0,
            x: -20
          }} animate={{
            opacity: 1,
            x: 0
          }} transition={{
            duration: 0.5
          }} className="w-full md:w-1/3">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-xl">
                <img src={profile} alt="Profile" className="w-full h-full object-cover" />
              </div>
            </motion.div>

            <motion.div initial={{
            opacity: 0,
            x: 20
          }} animate={{
            opacity: 1,
            x: 0
          }} transition={{
            duration: 0.5,
            delay: 0.2
          }} className="w-full md:w-2/3">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                Professional Summary
              </h2>
              <p className="text-slate-600 dark:text-slate-300 mb-6 leading-1 text-justify">
                I'm B.Tech graduate in Computer Science and Business Systems at Er. Perumal Manimekalai College of Engineering, affiliated with Anna University, with a strong passion for Cloud Computing And DevOps Engineer.
              </p>
              <p className="text-slate-600 dark:text-slate-300 mb-8 leading-1 text-justify">
                AWS Cloud & DevOps Engineer with hands-on experience in designing, deploying, and managing secure, scalable, and highly available cloud infrastructure on Amazon Web Services (AWS). Proficient in core AWS services including EC2, VPC, IAM, S3, CloudFront, Auto Scaling, Application Load Balancer, RDS, Lambda, API Gateway, ECS, Systems Manager, CloudWatch, CloudTrail, AWS Config, SNS, and ECR. Experienced in Infrastructure as Code (IaC) using AWS CloudFormation and Terraform, containerization with Docker, and CI/CD automation. Additionally, skilled in full-stack web development using Python, Django, HTML, CSS, JavaScript, Bootstrap, and MySQL, with a passion for building reliable and production-ready cloud solutions.
              </p>
              <div className="flex gap-4">
                <a href="/resume/Harish_Raj_Resume.pdf" download>
                  <Button>
                    <Download className="mr-2 h-4 w-4" />
                    Download Resume
                  </Button>
                </a>
              </div>
            </motion.div>
          </div>

          {/* Values Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {[{
            icon: Target,
            title: 'Career Objective',
            desc: 'To lead innovative projects that challenge the status quo and deliver tangible value to users.'
          }, {
            icon: Heart,
            title: 'Soft Skills',
            desc: 'Communication, Leadership, Problem-solving, Adaptability, and Emotional Intelligence.'
          }, {
            icon: GraduationCap,
            title: 'Education',
            desc: 'B.Tech graduate in Computer Science and Business (2022-2026) at Er. Perumal Manimekalai College of Engineering, Anna University.'
          }].map((item, i) => <motion.div key={i} initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            delay: i * 0.1,
            duration: 0.5
          }} className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 text-center">
                <div className="w-12 h-12 mx-auto bg-teal-100 dark:bg-teal-900/30 rounded-full flex items-center justify-center text-teal-600 dark:text-teal-400 mb-4">
                  <item.icon size={24} />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm">
                  {item.desc}
                </p>
              </motion.div>)}
          </div>

          {/* Quote Section */}
          <motion.div initial={{
          opacity: 0,
          scale: 0.95
        }} whileInView={{
          opacity: 1,
          scale: 1
        }} viewport={{
          once: true
        }} className="bg-slate-900 dark:bg-slate-800 p-10 rounded-2xl text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 text-6xl text-teal-500 opacity-20 font-serif transform -translate-x-2 -translate-y-4">
              "
            </div>
            <blockquote className="relative z-10">
              <p className="text-xl md:text-2xl font-medium text-white italic mb-6">
                Your job may start as a role, but with learning and consistency, it becomes a journey.
              </p>
              <footer className="text-teal-400 font-semibold">
                - My Philosophy
              </footer>
            </blockquote>
          </motion.div>
        </div>
      </div>
    </PageLayout>;
}