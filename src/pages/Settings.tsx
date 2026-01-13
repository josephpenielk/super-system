import { useState } from 'react';
import { motion } from 'framer-motion';
import { Layout } from '../components/layout/Layout';
import { GlassPanel } from '../components/ui/GlassPanel';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useCRMStore } from '../store/useCRMStore';
import { User, Building, Link as LinkIcon, Bell, Save, Package } from 'lucide-react';

export function Settings() {
  const { currentUser, integration } = useCRMStore();
  const [activeTab, setActiveTab] = useState('profile');

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'workspace', label: 'Workspace', icon: Building },
    { id: 'integrations', label: 'Integrations', icon: LinkIcon },
    { id: 'notifications', label: 'Notifications', icon: Bell },
  ];

  return (
    <Layout>
      <div className="space-y-6">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-semibold text-slate-900 dark:text-slate-50">
            Settings
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Manage your account and workspace preferences
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Settings Navigation */}
          <GlassPanel className="p-4 lg:col-span-1">
            <nav className="space-y-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`
                      w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm
                      transition-all duration-150
                      ${
                        activeTab === tab.id
                          ? 'bg-salud-green-500/20 text-salud-green-700 dark:text-salud-green-300 font-medium'
                          : 'text-slate-700 dark:text-slate-300 hover:bg-white/10'
                      }
                    `}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                );
              })}
            </nav>
          </GlassPanel>

          {/* Settings Content */}
          <div className="lg:col-span-3">
            {activeTab === 'profile' && (
              <GlassPanel className="p-6">
                <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50 mb-6">
                  Profile Settings
                </h2>
                <div className="space-y-6 max-w-xl">
                  <Input
                    label="Full Name"
                    defaultValue={currentUser.name}
                    placeholder="Your name"
                  />
                  <Input
                    label="Email Address"
                    type="email"
                    defaultValue={currentUser.email}
                    placeholder="your@email.com"
                  />
                  <Input
                    label="Role"
                    defaultValue={currentUser.role}
                    disabled
                  />
                  <Button variant="primary" icon={Save}>
                    Save Changes
                  </Button>
                </div>
              </GlassPanel>
            )}

            {activeTab === 'workspace' && (
              <GlassPanel className="p-6">
                <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50 mb-6">
                  Workspace Settings
                </h2>
                <div className="space-y-6 max-w-xl">
                  <Input
                    label="Workspace Name"
                    defaultValue="Salud Wellness"
                    placeholder="Your workspace name"
                  />
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Brand Color
                    </label>
                    <div className="flex items-center gap-3">
                      <input
                        type="color"
                        defaultValue="#22c55e"
                        className="w-12 h-12 rounded-lg cursor-pointer"
                      />
                      <span className="text-sm text-slate-600 dark:text-slate-400">
                        Choose your accent color
                      </span>
                    </div>
                  </div>
                  <Button variant="primary" icon={Save}>
                    Save Changes
                  </Button>
                </div>
              </GlassPanel>
            )}

            {activeTab === 'integrations' && (
              <GlassPanel className="p-6">
                <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50 mb-6">
                  Integrations
                </h2>
                <div className="space-y-4">
                  {/* Ecwid Integration */}
                  <div className="glass-card p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4">
                        <div className="p-3 rounded-lg bg-salud-green-500/20">
                          <Package className="w-6 h-6 text-salud-green-600" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
                            Ecwid
                          </h3>
                          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                            Sync customers and orders from your Ecwid store
                          </p>
                          {integration.status === 'connected' && (
                            <div className="mt-3 space-y-1">
                              <p className="text-xs text-salud-green-600">
                                ✓ Connected to {integration.metadata?.storeName}
                              </p>
                              <p className="text-xs text-slate-500 dark:text-slate-400">
                                Store ID: {integration.metadata?.storeId}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                      <Button
                        variant={integration.status === 'connected' ? 'secondary' : 'primary'}
                      >
                        {integration.status === 'connected' ? 'Disconnect' : 'Connect'}
                      </Button>
                    </div>
                  </div>
                </div>
              </GlassPanel>
            )}

            {activeTab === 'notifications' && (
              <GlassPanel className="p-6">
                <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50 mb-6">
                  Notification Preferences
                </h2>
                <div className="space-y-4 max-w-xl">
                  {[
                    { id: 'new-leads', label: 'New leads assigned to me', defaultChecked: true },
                    { id: 'tasks', label: 'Task reminders', defaultChecked: true },
                    { id: 'campaigns', label: 'Campaign status updates', defaultChecked: true },
                    { id: 'weekly', label: 'Weekly summary email', defaultChecked: false },
                  ].map((notification) => (
                    <label
                      key={notification.id}
                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        defaultChecked={notification.defaultChecked}
                        className="rounded"
                      />
                      <span className="text-sm text-slate-700 dark:text-slate-300">
                        {notification.label}
                      </span>
                    </label>
                  ))}
                  <Button variant="primary" icon={Save}>
                    Save Preferences
                  </Button>
                </div>
              </GlassPanel>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
