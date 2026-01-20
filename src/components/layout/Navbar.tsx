import React, { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Code2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ThemeToggle } from '../ui/ThemeToggle';
import { cn } from '../../utils/cn';
const navItems = [{
  name: 'Home',
  path: '/'
}, {
  name: 'About',
  path: '/about'
}, {
  name: 'Skills',
  path: '/skills'
}, {
  name: 'Experience',
  path: '/experience'
}, {
  name: 'Projects',
  path: '/projects'
}, {
  name: 'Certifications',
  path: '/certifications'
}, {
  name: 'Contact',
  path: '/contact'
}];
export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);
  return <header className={cn('fixed top-0 left-0 right-0 z-40 transition-all duration-300', scrolled ? 'bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5')}>
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <NavLink to="/" className="flex items-center gap-2 text-xl font-bold text-slate-900 dark:text-white group">
          <div className="p-2 bg-teal-600 rounded-lg text-white group-hover:scale-105 transition-transform">
            <Code2 size={24} />
          </div>
          <span>DevPortfolio</span>
        </NavLink>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map(item => <NavLink key={item.path} to={item.path} className={({
          isActive
        }) => cn('px-4 py-2 rounded-md text-sm font-medium transition-colors relative', isActive ? 'text-teal-600 dark:text-teal-400' : 'text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 hover:bg-slate-100 dark:hover:bg-slate-800')}>
              {({
            isActive
          }) => <>
                  {item.name}
                  {isActive && <motion.div layoutId="navbar-indicator" className="absolute bottom-0 left-0 right-0 h-0.5 bg-teal-600 dark:bg-teal-400 mx-3" initial={false} transition={{
              type: 'spring',
              stiffness: 500,
              damping: 30
            }} />}
                </>}
            </NavLink>)}
          <div className="ml-4 pl-4 border-l border-slate-200 dark:border-slate-700">
            <ThemeToggle />
          </div>
        </nav>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-4 lg:hidden">
          <ThemeToggle />
          <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md" aria-label="Toggle menu">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && <motion.div initial={{
        opacity: 0,
        height: 0
      }} animate={{
        opacity: 1,
        height: 'auto'
      }} exit={{
        opacity: 0,
        height: 0
      }} className="lg:hidden bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 overflow-hidden">
            <nav className="container mx-auto px-4 py-4 flex flex-col gap-2">
              {navItems.map(item => <NavLink key={item.path} to={item.path} className={({
            isActive
          }) => cn('px-4 py-3 rounded-md text-base font-medium transition-colors', isActive ? 'bg-teal-50 dark:bg-teal-900/20 text-teal-600 dark:text-teal-400' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800')}>
                  {item.name}
                </NavLink>)}
            </nav>
          </motion.div>}
      </AnimatePresence>
    </header>;
}