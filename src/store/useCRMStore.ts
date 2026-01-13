import { create } from 'zustand';
import {
  User,
  Lead,
  Customer,
  Pipeline,
  Deal,
  List,
  Activity,
  Newsletter,
  IntegrationConnection,
  BillingSubscription,
  DashboardData,
} from '../types';
import {
  mockUsers,
  mockLeads,
  mockCustomers,
  mockPipeline,
  mockDeals,
  mockLists,
  mockActivities,
  mockNewsletters,
  mockIntegration,
  mockBilling,
  mockDashboardData,
} from '../lib/mockData';

interface CRMStore {
  // Data
  currentUser: User;
  users: User[];
  leads: Lead[];
  customers: Customer[];
  pipeline: Pipeline;
  deals: Deal[];
  lists: List[];
  activities: Activity[];
  newsletters: Newsletter[];
  integration: IntegrationConnection;
  billing: BillingSubscription;
  dashboardData: DashboardData;

  // Actions for Deals (Kanban)
  moveDeal: (dealId: string, newStageId: string) => void;
  updateDeal: (dealId: string, updates: Partial<Deal>) => void;
  createDeal: (deal: Omit<Deal, 'id' | 'createdAt'>) => void;
  deleteDeal: (dealId: string) => void;

  // Actions for Leads
  createLead: (lead: Omit<Lead, 'id' | 'createdAt'>) => void;
  updateLead: (leadId: string, updates: Partial<Lead>) => void;
  deleteLead: (leadId: string) => void;
  bulkUpdateLeads: (leadIds: string[], updates: Partial<Lead>) => void;

  // Actions for Customers
  syncEcwidCustomers: () => Promise<void>;

  // Actions for Activities
  addActivity: (activity: Omit<Activity, 'id' | 'timestamp'>) => void;

  // Actions for Newsletters
  createNewsletter: (newsletter: Omit<Newsletter, 'id'>) => void;
  updateNewsletter: (newsletterId: string, updates: Partial<Newsletter>) => void;
}

export const useCRMStore = create<CRMStore>((set, get) => ({
  // Initial data
  currentUser: mockUsers[0],
  users: mockUsers,
  leads: mockLeads,
  customers: mockCustomers,
  pipeline: mockPipeline,
  deals: mockDeals,
  lists: mockLists,
  activities: mockActivities,
  newsletters: mockNewsletters,
  integration: mockIntegration,
  billing: mockBilling,
  dashboardData: mockDashboardData,

  // Deal actions
  moveDeal: (dealId, newStageId) => {
    set((state) => ({
      deals: state.deals.map((deal) =>
        deal.id === dealId
          ? { ...deal, stageId: newStageId, daysInStage: 0 }
          : deal
      ),
    }));
  },

  updateDeal: (dealId, updates) => {
    set((state) => ({
      deals: state.deals.map((deal) =>
        deal.id === dealId ? { ...deal, ...updates } : deal
      ),
    }));
  },

  createDeal: (dealData) => {
    const newDeal: Deal = {
      ...dealData,
      id: `d${Date.now()}`,
      createdAt: new Date().toISOString(),
      daysInStage: 0,
    };
    set((state) => ({ deals: [...state.deals, newDeal] }));
  },

  deleteDeal: (dealId) => {
    set((state) => ({
      deals: state.deals.filter((deal) => deal.id !== dealId),
    }));
  },

  // Lead actions
  createLead: (leadData) => {
    const newLead: Lead = {
      ...leadData,
      id: `l${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    set((state) => ({ leads: [...state.leads, newLead] }));
  },

  updateLead: (leadId, updates) => {
    set((state) => ({
      leads: state.leads.map((lead) =>
        lead.id === leadId ? { ...lead, ...updates } : lead
      ),
    }));
  },

  deleteLead: (leadId) => {
    set((state) => ({
      leads: state.leads.filter((lead) => lead.id !== leadId),
    }));
  },

  bulkUpdateLeads: (leadIds, updates) => {
    set((state) => ({
      leads: state.leads.map((lead) =>
        leadIds.includes(lead.id) ? { ...lead, ...updates } : lead
      ),
    }));
  },

  // Customer actions
  syncEcwidCustomers: async () => {
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        set((state) => ({
          integration: {
            ...state.integration,
            metadata: {
              ...state.integration.metadata,
              lastSync: new Date().toISOString(),
            },
          },
        }));
        resolve();
      }, 2000);
    });
  },

  // Activity actions
  addActivity: (activityData) => {
    const newActivity: Activity = {
      ...activityData,
      id: `a${Date.now()}`,
      timestamp: new Date().toISOString(),
    };
    set((state) => ({
      activities: [newActivity, ...state.activities],
    }));
  },

  // Newsletter actions
  createNewsletter: (newsletterData) => {
    const newNewsletter: Newsletter = {
      ...newsletterData,
      id: `n${Date.now()}`,
    };
    set((state) => ({
      newsletters: [...state.newsletters, newNewsletter],
    }));
  },

  updateNewsletter: (newsletterId, updates) => {
    set((state) => ({
      newsletters: state.newsletters.map((newsletter) =>
        newsletter.id === newsletterId ? { ...newsletter, ...updates } : newsletter
      ),
    }));
  },
}));
