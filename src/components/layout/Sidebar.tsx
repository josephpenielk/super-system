import { ReactNode, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Filter, Star, Clock } from 'lucide-react';
import { GlassPanel } from '../ui/GlassPanel';

interface SidebarProps {
  children: ReactNode;
  title?: string;
}

export function Sidebar({ children, title }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <AnimatePresence initial={false}>
      <motion.aside
        initial={{ width: 320 }}
        animate={{ width: isCollapsed ? 0 : 320 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="relative overflow-hidden"
      >
        <GlassPanel className="h-full overflow-y-auto p-6 space-y-6 border-r">
          {/* Collapse Toggle */}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="absolute top-4 -right-3 z-10 p-1.5 rounded-full glass-card hover:shadow-lg"
            aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {isCollapsed ? (
              <ChevronRight className="w-4 h-4" />
            ) : (
              <ChevronLeft className="w-4 h-4" />
            )}
          </button>

          {!isCollapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.1 }}
            >
              {title && (
                <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-50 mb-4">
                  {title}
                </h2>
              )}
              {children}
            </motion.div>
          )}
        </GlassPanel>
      </motion.aside>
    </AnimatePresence>
  );
}

interface SidebarSectionProps {
  title: string;
  icon?: React.ComponentType<{ className?: string }>;
  children: ReactNode;
}

export function SidebarSection({ title, icon: Icon, children }: SidebarSectionProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-400 uppercase tracking-wider">
        {Icon && <Icon className="w-4 h-4" />}
        <span>{title}</span>
      </div>
      <div className="space-y-2">{children}</div>
    </div>
  );
}

interface SidebarItemProps {
  label: string;
  icon?: React.ComponentType<{ className?: string }>;
  active?: boolean;
  count?: number;
  onClick?: () => void;
}

export function SidebarItem({ label, icon: Icon, active, count, onClick }: SidebarItemProps) {
  return (
    <button
      onClick={onClick}
      className={`
        w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm
        transition-all duration-150
        ${
          active
            ? 'bg-salud-green-500/20 text-salud-green-700 dark:text-salud-green-300 font-medium'
            : 'text-slate-700 dark:text-slate-300 hover:bg-white/10'
        }
      `}
    >
      <div className="flex items-center gap-2">
        {Icon && <Icon className="w-4 h-4" />}
        <span>{label}</span>
      </div>
      {count !== undefined && (
        <span className="text-xs px-2 py-0.5 rounded-full bg-white/20">
          {count}
        </span>
      )}
    </button>
  );
}

// Preset sidebar filters
export function FilterSidebar() {
  return (
    <Sidebar title="Filters">
      <SidebarSection title="Saved Views" icon={Star}>
        <SidebarItem label="All Leads" active count={143} />
        <SidebarItem label="New Website Leads" count={23} />
        <SidebarItem label="VIP Customers" count={8} />
        <SidebarItem label="Ecwid Buyers" count={89} />
      </SidebarSection>

      <SidebarSection title="Quick Filters" icon={Filter}>
        <SidebarItem label="Last 7 days" icon={Clock} />
        <SidebarItem label="Last 30 days" icon={Clock} />
        <SidebarItem label="This quarter" icon={Clock} />
      </SidebarSection>
    </Sidebar>
  );
}
