import { motion } from 'framer-motion';
import { Layout } from '../components/layout/Layout';
import { GlassPanel } from '../components/ui/GlassPanel';
import { Button } from '../components/ui/Button';
import { Tag } from '../components/ui/Tag';
import { useCRMStore } from '../store/useCRMStore';
import { Plus, Users, Filter, Calendar } from 'lucide-react';

export function Lists() {
  const { lists } = useCRMStore();

  return (
    <Layout>
      <div className="space-y-6">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <div>
            <h1 className="text-3xl font-semibold text-slate-900 dark:text-slate-50">
              Lists & Segments
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Create and manage targeted segments
            </p>
          </div>
          <Button variant="primary" icon={Plus}>
            New List
          </Button>
        </motion.div>

        {/* Lists Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {lists.map((list, index) => (
            <motion.div
              key={list.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <GlassPanel className="p-6 hover:shadow-xl hover:scale-[1.02] transition-all cursor-pointer">
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2">
                      {list.type === 'dynamic' ? (
                        <Filter className="w-5 h-5 text-salud-green-600" />
                      ) : (
                        <Users className="w-5 h-5 text-blue-600" />
                      )}
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
                        {list.name}
                      </h3>
                    </div>
                    <Tag
                      label={list.type}
                      className={
                        list.type === 'dynamic'
                          ? 'bg-salud-green-500/20 text-salud-green-700 border-salud-green-500/30'
                          : 'bg-blue-500/20 text-blue-700 border-blue-500/30'
                      }
                    />
                  </div>

                  {list.description && (
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      {list.description}
                    </p>
                  )}

                  <div className="flex items-center justify-between">
                    <div className="glass-card px-3 py-2">
                      <p className="text-xs text-slate-600 dark:text-slate-400">Count</p>
                      <p className="text-xl font-semibold text-slate-900 dark:text-slate-50">
                        {list.count}
                      </p>
                    </div>
                    <Tag label={list.entityType} />
                  </div>

                  {list.lastUsed && (
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <Calendar className="w-3 h-3" />
                      <span>
                        Last used:{' '}
                        {new Date(list.lastUsed).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                        })}
                      </span>
                    </div>
                  )}
                </div>
              </GlassPanel>
            </motion.div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
