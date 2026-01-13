import { useState } from 'react';
import { motion } from 'framer-motion';
import { Layout } from '../components/layout/Layout';
import { GlassPanel } from '../components/ui/GlassPanel';
import { Button } from '../components/ui/Button';
import { Tag } from '../components/ui/Tag';
import { useCRMStore } from '../store/useCRMStore';
import { RefreshCw, Package, DollarSign, Calendar } from 'lucide-react';

export function Customers() {
  const { customers, integration, syncEcwidCustomers } = useCRMStore();
  const [isSyncing, setIsSyncing] = useState(false);

  const handleSync = async () => {
    setIsSyncing(true);
    await syncEcwidCustomers();
    setIsSyncing(false);
  };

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
              Customers
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Your valued wellness community members
            </p>
          </div>
          {integration.status === 'connected' && (
            <Button
              variant="secondary"
              icon={RefreshCw}
              onClick={handleSync}
              loading={isSyncing}
            >
              Sync with Ecwid
            </Button>
          )}
        </motion.div>

        {/* Ecwid Integration Status */}
        {integration.status === 'connected' && (
          <GlassPanel className="p-4 bg-salud-green-500/10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-salud-green-500/20">
                  <Package className="w-5 h-5 text-salud-green-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-50">
                    Connected to {integration.metadata?.storeName}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    Last synced:{' '}
                    {integration.metadata?.lastSync
                      ? new Date(integration.metadata.lastSync).toLocaleString()
                      : 'Never'}
                  </p>
                </div>
              </div>
            </div>
          </GlassPanel>
        )}

        {/* Customers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {customers.map((customer, index) => (
            <motion.div
              key={customer.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <GlassPanel className="p-6 hover:shadow-xl hover:scale-[1.02] transition-all cursor-pointer">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
                      {customer.firstName} {customer.lastName}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      {customer.email}
                    </p>
                    {customer.location && (
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        {customer.location}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {customer.tags.map((tag) => (
                      <Tag key={tag} label={tag} />
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="glass-card p-3">
                      <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 mb-1">
                        <DollarSign className="w-4 h-4" />
                        <span className="text-xs">LTV</span>
                      </div>
                      <p className="text-lg font-semibold text-slate-900 dark:text-slate-50">
                        ${customer.lifetimeValue}
                      </p>
                    </div>
                    <div className="glass-card p-3">
                      <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 mb-1">
                        <Package className="w-4 h-4" />
                        <span className="text-xs">Orders</span>
                      </div>
                      <p className="text-lg font-semibold text-slate-900 dark:text-slate-50">
                        {customer.ordersCount}
                      </p>
                    </div>
                  </div>

                  {customer.lastOrderDate && (
                    <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                      <Calendar className="w-3 h-3" />
                      <span>
                        Last order:{' '}
                        {new Date(customer.lastOrderDate).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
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
