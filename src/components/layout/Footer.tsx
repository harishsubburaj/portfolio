import React from 'react';
import { Github, Linkedin, Instagram, Mail } from 'lucide-react';
export function Footer() {
  const currentYear = new Date().getFullYear();
  return <footer className="bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-12 mt-auto">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
              DevPortfolio
            </h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm">
              Building digital experiences with code and creativity.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a href="https://github.com/harishsubburaj/" className="p-2 text-slate-500 hover:text-teal-600 dark:text-slate-400 dark:hover:text-teal-400 transition-colors" aria-label="GitHub">
              <Github size={20} />
            </a>
            <a href="https://www.linkedin.com/in/mrharishraj/" className="p-2 text-slate-500 hover:text-teal-600 dark:text-slate-400 dark:hover:text-teal-400 transition-colors" aria-label="LinkedIn">
              <Linkedin size={20} />
            </a>
            <a href="https://www.instagram.com/harish._.s_/" target="_blank" rel="noopener noreferrer" className="p-2 text-slate-500 hover:text-pink-600 dark:text-slate-400 dark:hover:text-pink-400 transition-colors" aria-label="instagram">
            <Instagram size={20} />
            </a>
            <a href="mailto:harishraj.subburaj@gmail.com" className="p-2 text-slate-500 hover:text-teal-600 dark:text-slate-400 dark:hover:text-teal-400 transition-colors" aria-label="Email">
              <Mail size={20} />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-slate-200 dark:border-slate-800 text-center text-sm text-slate-500 dark:text-slate-500">
          <p>© {currentYear} Harish Portfolio. All rights reserved.</p>
        </div>
      </div>
    </footer>;
}