import { useState } from 'react';
import { motion } from 'framer-motion';
import { Layout } from '../components/layout/Layout';
import { FilterSidebar } from '../components/layout/Sidebar';
import { GlassPanel } from '../components/ui/GlassPanel';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Tag } from '../components/ui/Tag';
import { useCRMStore } from '../store/useCRMStore';
import { Plus, Search, Filter, Download, MoreVertical, Mail, Phone } from 'lucide-react';

export function Leads() {
  const { leads } = useCRMStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLeads, setSelectedLeads] = useState<string[]>([]);

  const filteredLeads = leads.filter((lead) => {
    const query = searchQuery.toLowerCase();
    return (
      lead.firstName.toLowerCase().includes(query) ||
      lead.lastName.toLowerCase().includes(query) ||
      lead.email.toLowerCase().includes(query)
    );
  });

  const toggleLeadSelection = (leadId: string) => {
    setSelectedLeads((prev) =>
      prev.includes(leadId)
        ? prev.filter((id) => id !== leadId)
        : [...prev, leadId]
    );
  };

  const toggleAllLeads = () => {
    if (selectedLeads.length === filteredLeads.length) {
      setSelectedLeads([]);
    } else {
      setSelectedLeads(filteredLeads.map((lead) => lead.id));
    }
  };

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      new: 'bg-blue-500/20 text-blue-700 border-blue-500/30',
      contacted: 'bg-purple-500/20 text-purple-700 border-purple-500/30',
      qualified: 'bg-green-500/20 text-green-700 border-green-500/30',
      converted: 'bg-salud-green-500/20 text-salud-green-700 border-salud-green-500/30',
      lost: 'bg-red-500/20 text-red-700 border-red-500/30',
    };
    return colors[status] || '';
  };

  return (
    <Layout sidebar={<FilterSidebar />}>
      <div className="space-y-6">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <div>
            <h1 className="text-3xl font-semibold text-slate-900 dark:text-slate-50">
              Leads
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Manage and nurture your potential customers
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="secondary" icon={Download}>
              Import
            </Button>
            <Button variant="primary" icon={Plus}>
              Add Lead
            </Button>
          </div>
        </motion.div>

        {/* Toolbar */}
        <GlassPanel className="p-4">
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <Input
                placeholder="Search leads by name or email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                icon={Search}
                iconPosition="left"
              />
            </div>
            <Button variant="ghost" icon={Filter}>
              Filter
            </Button>
          </div>

          {selectedLeads.length > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-4 flex items-center gap-3"
            >
              <span className="text-sm text-slate-600 dark:text-slate-400">
                {selectedLeads.length} selected
              </span>
              <Button variant="ghost" size="sm">
                Assign Owner
              </Button>
              <Button variant="ghost" size="sm">
                Add Tags
              </Button>
              <Button variant="ghost" size="sm">
                Add to List
              </Button>
              <Button variant="ghost" size="sm">
                Delete
              </Button>
            </motion.div>
          )}
        </GlassPanel>

        {/* Leads Table */}
        <GlassPanel className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr>
                  <th className="table-header w-12">
                    <input
                      type="checkbox"
                      checked={selectedLeads.length === filteredLeads.length}
                      onChange={toggleAllLeads}
                      className="rounded"
                    />
                  </th>
                  <th className="table-header text-left">Name</th>
                  <th className="table-header text-left">Contact</th>
                  <th className="table-header text-left">Source</th>
                  <th className="table-header text-left">Tags</th>
                  <th className="table-header text-left">Status</th>
                  <th className="table-header text-left">Owner</th>
                  <th className="table-header text-left">Created</th>
                  <th className="table-header w-12"></th>
                </tr>
              </thead>
              <tbody>
                {filteredLeads.map((lead, index) => (
                  <motion.tr
                    key={lead.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.03 }}
                    className="table-row"
                  >
                    <td className="px-4 py-3">
                      <input
                        type="checkbox"
                        checked={selectedLeads.includes(lead.id)}
                        onChange={() => toggleLeadSelection(lead.id)}
                        className="rounded"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-medium text-slate-900 dark:text-slate-50">
                        {lead.firstName} {lead.lastName}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                          <Mail className="w-3 h-3" />
                          <span>{lead.email}</span>
                        </div>
                        {lead.phone && (
                          <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                            <Phone className="w-3 h-3" />
                            <span>{lead.phone}</span>
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <Tag label={lead.source} />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-1">
                        {lead.tags.slice(0, 2).map((tag) => (
                          <Tag key={tag} label={tag} />
                        ))}
                        {lead.tags.length > 2 && (
                          <Tag label={`+${lead.tags.length - 2}`} />
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`tag ${getStatusColor(lead.status)}`}>
                        {lead.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="text-sm text-slate-600 dark:text-slate-400">
                        {lead.ownerUserId ? 'Assigned' : 'Unassigned'}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="text-sm text-slate-600 dark:text-slate-400">
                        {new Date(lead.createdAt).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                        })}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <button className="p-1 hover:bg-white/10 rounded transition-colors">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredLeads.length === 0 && (
            <div className="text-center py-12">
              <p className="text-slate-500 dark:text-slate-400">
                No leads found. Try adjusting your search or filters.
              </p>
            </div>
          )}
        </GlassPanel>
      </div>
    </Layout>
  );
}
