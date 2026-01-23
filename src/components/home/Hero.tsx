import React, { useEffect, useState } from 'react';
import profile from '../assets/profile.jpg';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Github, Linkedin, Mail, Code, Award } from 'lucide-react';
import { Button } from '../ui/Button';
import { Link } from 'react-router-dom';
export function Hero() {
  const [text, setText] = useState('');
  const fullText = 'Full Stack Developer';
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setText(fullText.substring(0, index));
      index++;
      if (index > fullText.length) {
        clearInterval(interval);
      }
    }, 50);
    return () => clearInterval(interval);
  }, []);
  return <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-teal-100/20 via-slate-50 to-slate-50 dark:from-teal-900/20 dark:via-slate-900 dark:to-slate-900" />
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 md:px-6 flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-20">
        {/* Text Content */}
        <div className="flex-1 text-center lg:text-left z-10">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.5
        }}>
            <span className="inline-block px-3 py-1 mb-4 text-sm font-medium text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-900/30 rounded-full border border-teal-100 dark:border-teal-800">
              Available for freelance & full-time roles
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-slate-900 dark:text-white mb-6">
              Hi, I'm{' Harish Raj '}
              <br />
              <span className="text-2xl md:text-4xl lg:text-5xl text-slate-600 dark:text-slate-400 font-medium h-16 block mt-2">
                {text}
                <span className="animate-pulse"></span>
              </span>
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Full Stack Web Developer passionate about building efficient, user-friendly, and scalable web applications. Experienced in Django, REST APIs, SpringBoot, and AI-based forecasting systems, with a strong focus on real-world problem solving.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10">
              <Link to="/projects">
                <Button size="lg" className="w-full sm:w-auto group">
                  Explore Portfolio
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <a href="/resume/Harish_Raj_Resume.pdf" download>
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  <Download className="mr-2 h-4 w-4" />
                  Download Resume
                </Button>
              </a>
            </div>

            <div className="flex items-center justify-center lg:justify-start gap-6 text-slate-500 dark:text-slate-400">
              <a href="https://github.com/harishsubburaj/" className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors">
                <Github size={24} />
              </a>
              <a href="https://www.linkedin.com/in/mrharishraj/" className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors">
                <Linkedin size={24} />
              </a>
              <a href="mailto:harishraj.subburaj@gmail.com" className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors">
                <Mail size={24} />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Image/Visual */}
        <motion.div className="flex-1 relative" initial={{
        opacity: 0,
        scale: 0.9
      }} animate={{
        opacity: 1,
        scale: 1
      }} transition={{
        duration: 0.5,
        delay: 0.2
      }}>
          <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-[500px] lg:h-[500px] mx-auto">
            <div className="absolute inset-0 bg-gradient-to-tr from-teal-500 to-blue-500 rounded-full opacity-20 blur-2xl animate-pulse" />
            <div className="relative w-full h-full rounded-2xl overflow-hidden border-2 border-slate-200 dark:border-slate-800 shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
              <img src={profile} alt="Profile" className="w-full h-full object-cover" />
            </div>

            {/* Floating Cards */}
            <motion.div className="absolute -bottom-6 -left-6 bg-white dark:bg-slate-800 p-4 rounded-xl shadow-xl border border-slate-100 dark:border-slate-700 max-w-[200px]" initial={{
            y: 20,
            opacity: 0
          }} animate={{
            y: 0,
            opacity: 1
          }} transition={{
            delay: 0.6
          }}>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg text-green-600 dark:text-green-400">
                  <Code size={20} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Clean Code
                  </p>
                  <p className="font-bold text-slate-900 dark:text-white">
                    Always
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div className="absolute -top-6 -right-6 bg-white dark:bg-slate-800 p-4 rounded-xl shadow-xl border border-slate-100 dark:border-slate-700 max-w-[200px]" initial={{
            y: -20,
            opacity: 0
          }} animate={{
            y: 0,
            opacity: 1
          }} transition={{
            delay: 0.8
          }}>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg text-blue-600 dark:text-blue-400">
                  <Award size={20} />
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Experience
                  </p>
                  <p className="font-bold text-slate-900 dark:text-white">
                    Fresher
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>;
}