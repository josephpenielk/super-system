import { motion, HTMLMotionProps } from 'framer-motion';
import { ReactNode } from 'react';

interface GlassPanelProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  variant?: 'default' | 'light';
  hover?: boolean;
}

export function GlassPanel({
  children,
  variant = 'default',
  hover = false,
  className = '',
  ...props
}: GlassPanelProps) {
  const baseClass = variant === 'light' ? 'glass-panel-light' : 'glass-panel';
  const hoverClass = hover ? 'hover:shadow-xl hover:scale-[1.02] transition-all duration-200' : '';

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      className={`${baseClass} ${hoverClass} ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function GlassCard({
  children,
  className = '',
  ...props
}: HTMLMotionProps<'div'> & { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      className={`glass-card ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}
