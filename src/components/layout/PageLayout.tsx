import React from 'react';
import { motion } from 'framer-motion';
import { pageTransition } from '../../utils/animations';
interface PageLayoutProps {
  children: React.ReactNode;
  className?: string;
}
export function PageLayout({
  children,
  className
}: PageLayoutProps) {
  return <motion.main variants={pageTransition} initial="initial" animate="animate" exit="exit" className={className}>
      {children}
    </motion.main>;
}