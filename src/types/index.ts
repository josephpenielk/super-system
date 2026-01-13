// Core entity types for Salud CRM

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'owner' | 'marketer' | 'support';
  avatarUrl?: string;
  createdAt: string;
  lastLogin?: string;
}

export interface Lead {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  source: 'Ecwid' | 'Website' | 'Manual' | 'CSV' | 'Facebook';
  tags: string[];
  status: 'new' | 'contacted' | 'qualified' | 'converted' | 'lost';
  ownerUserId?: string;
  createdAt: string;
  lastContactAt?: string;
  notes?: string;
}

export interface Customer {
  id: string;
  ecwidCustomerId?: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  location?: string;
  language?: string;
  lifetimeValue: number;
  ordersCount: number;
  lastOrderDate?: string;
  tags: string[];
  subscriptionOptIn: boolean;
  createdAt: string;
}

export interface Pipeline {
  id: string;
  name: string;
  description?: string;
  isDefault: boolean;
  createdBy: string;
  stages: Stage[];
}

export interface Stage {
  id: string;
  pipelineId: string;
  name: string;
  orderIndex: number;
  color: string;
  winProbability: number;
}

export interface Deal {
  id: string;
  pipelineId: string;
  stageId: string;
  title: string;
  leadId?: string;
  customerId?: string;
  estimatedValue: number;
  currency: string;
  createdAt: string;
  expectedCloseDate?: string;
  status: 'open' | 'won' | 'lost';
  tags: string[];
  daysInStage: number;
}

export interface List {
  id: string;
  name: string;
  description?: string;
  type: 'static' | 'dynamic';
  entityType: 'Lead' | 'Customer';
  filterDefinition?: FilterCondition[];
  count: number;
  lastUsed?: string;
  createdAt: string;
}

export interface FilterCondition {
  field: string;
  operator: 'equals' | 'contains' | 'greater_than' | 'less_than' | 'in' | 'not_in';
  value: any;
}

export interface Activity {
  id: string;
  entityType: 'Lead' | 'Customer' | 'Deal';
  entityId: string;
  type: 'note' | 'email_sent' | 'call' | 'task' | 'status_change';
  timestamp: string;
  createdBy: string;
  metadata?: Record<string, any>;
  description: string;
}

export interface Newsletter {
  id: string;
  name: string;
  subject: string;
  status: 'draft' | 'scheduled' | 'sent';
  segmentId?: string;
  scheduledAt?: string;
  sentAt?: string;
  metrics?: {
    opens: number;
    clicks: number;
    unsubscribes: number;
    recipients: number;
  };
  content?: string;
}

export interface IntegrationConnection {
  id: string;
  type: 'Ecwid';
  status: 'connected' | 'disconnected' | 'error';
  connectedAt?: string;
  metadata?: {
    storeId?: string;
    storeName?: string;
    lastSync?: string;
  };
}

export interface BillingSubscription {
  id: string;
  planId: string;
  planName: string;
  status: 'active' | 'canceled' | 'past_due';
  renewalDate: string;
  seats: number;
  price: number;
  currency: string;
}

// Dashboard KPI types
export interface KPIMetric {
  label: string;
  value: number;
  delta?: number;
  deltaLabel?: string;
  format?: 'number' | 'currency' | 'percentage';
}

export interface DashboardData {
  kpis: {
    newLeads: KPIMetric;
    newCustomers: KPIMetric;
    revenue: KPIMetric;
    newsletterPerformance: KPIMetric;
  };
  pipelineOverview: {
    stageId: string;
    stageName: string;
    count: number;
    value: number;
  }[];
  recentActivities: Activity[];
}
