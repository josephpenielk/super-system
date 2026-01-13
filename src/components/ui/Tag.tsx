import { motion } from 'framer-motion';
import { X } from 'lucide-react';

interface TagProps {
  label: string;
  color?: string;
  onRemove?: () => void;
  className?: string;
}

export function Tag({ label, color, onRemove, className = '' }: TagProps) {
  const colorClasses = color
    ? `bg-${color}-500/20 border-${color}-500/30 text-${color}-700 dark:text-${color}-300`
    : '';

  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className={`tag ${colorClasses} ${className}`}
    >
      {label}
      {onRemove && (
        <button
          onClick={onRemove}
          className="ml-1 hover:text-slate-900 dark:hover:text-slate-100 transition-colors"
          aria-label={`Remove ${label}`}
        >
          <X className="w-3 h-3" />
        </button>
      )}
    </motion.span>
  );
}
