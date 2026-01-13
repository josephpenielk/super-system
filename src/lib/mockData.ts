import {
  User,
  Lead,
  Customer,
  Pipeline,
  Stage,
  Deal,
  List,
  Activity,
  Newsletter,
  IntegrationConnection,
  BillingSubscription,
  DashboardData,
} from '../types';

// Mock Users
export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Jane Doe',
    email: 'jane@salud.com',
    role: 'owner',
    createdAt: '2024-01-15T10:00:00Z',
  },
  {
    id: '2',
    name: 'Carlos Martinez',
    email: 'carlos@salud.com',
    role: 'marketer',
    createdAt: '2024-02-01T10:00:00Z',
  },
  {
    id: '3',
    name: 'Sofia Chen',
    email: 'sofia@salud.com',
    role: 'support',
    createdAt: '2024-02-15T10:00:00Z',
  },
];

// Mock Stages
export const mockStages: Stage[] = [
  { id: 's1', pipelineId: 'p1', name: 'New', orderIndex: 0, color: '#94a3b8', winProbability: 10 },
  { id: 's2', pipelineId: 'p1', name: 'Contacted', orderIndex: 1, color: '#60a5fa', winProbability: 30 },
  { id: 's3', pipelineId: 'p1', name: 'Qualified', orderIndex: 2, color: '#a78bfa', winProbability: 60 },
  { id: 's4', pipelineId: 'p1', name: 'Proposal Sent', orderIndex: 3, color: '#f59e0b', winProbability: 80 },
  { id: 's5', pipelineId: 'p1', name: 'Converted', orderIndex: 4, color: '#22c55e', winProbability: 100 },
];

// Mock Pipeline
export const mockPipeline: Pipeline = {
  id: 'p1',
  name: 'Sales Pipeline',
  description: 'Main sales pipeline for new leads',
  isDefault: true,
  createdBy: '1',
  stages: mockStages,
};

// Mock Leads
export const mockLeads: Lead[] = [
  {
    id: 'l1',
    firstName: 'Maria',
    lastName: 'Rodriguez',
    email: 'maria.r@email.com',
    phone: '+1-555-0101',
    source: 'Website',
    tags: ['Hormonal Balance', 'First-time'],
    status: 'new',
    ownerUserId: '3',
    createdAt: '2026-01-10T14:30:00Z',
    lastContactAt: '2026-01-11T09:00:00Z',
  },
  {
    id: 'l2',
    firstName: 'James',
    lastName: 'Wilson',
    email: 'jwilson@email.com',
    phone: '+1-555-0102',
    source: 'Facebook',
    tags: ['Energy Boost', 'Repeat Inquiry'],
    status: 'contacted',
    ownerUserId: '2',
    createdAt: '2026-01-08T10:15:00Z',
    lastContactAt: '2026-01-09T11:30:00Z',
  },
  {
    id: 'l3',
    firstName: 'Aisha',
    lastName: 'Patel',
    email: 'aisha.p@email.com',
    phone: '+1-555-0103',
    source: 'Ecwid',
    tags: ['Metabolic Health', 'VIP'],
    status: 'qualified',
    ownerUserId: '2',
    createdAt: '2026-01-05T16:20:00Z',
    lastContactAt: '2026-01-10T14:00:00Z',
  },
  {
    id: 'l4',
    firstName: 'David',
    lastName: 'Kim',
    email: 'david.kim@email.com',
    source: 'Website',
    tags: ['Stress Relief'],
    status: 'new',
    ownerUserId: '3',
    createdAt: '2026-01-12T08:45:00Z',
  },
  {
    id: 'l5',
    firstName: 'Elena',
    lastName: 'Gonzalez',
    email: 'elena.g@email.com',
    phone: '+1-555-0105',
    source: 'CSV',
    tags: ['Sleep Support', 'Newsletter'],
    status: 'contacted',
    ownerUserId: '2',
    createdAt: '2026-01-07T12:00:00Z',
    lastContactAt: '2026-01-08T15:30:00Z',
  },
];

// Mock Customers
export const mockCustomers: Customer[] = [
  {
    id: 'c1',
    ecwidCustomerId: 'ecw_12345',
    firstName: 'Robert',
    lastName: 'Chen',
    email: 'robert.chen@email.com',
    phone: '+1-555-0201',
    location: 'San Francisco, CA',
    language: 'en',
    lifetimeValue: 450,
    ordersCount: 5,
    lastOrderDate: '2025-12-20T10:00:00Z',
    tags: ['VIP', 'Repeat Customer', 'Ecwid'],
    subscriptionOptIn: true,
    createdAt: '2025-06-10T10:00:00Z',
  },
  {
    id: 'c2',
    ecwidCustomerId: 'ecw_12346',
    firstName: 'Laura',
    lastName: 'Thompson',
    email: 'laura.t@email.com',
    phone: '+1-555-0202',
    location: 'Austin, TX',
    language: 'en',
    lifetimeValue: 180,
    ordersCount: 2,
    lastOrderDate: '2026-01-05T10:00:00Z',
    tags: ['Ecwid'],
    subscriptionOptIn: true,
    createdAt: '2025-10-15T10:00:00Z',
  },
  {
    id: 'c3',
    firstName: 'Michael',
    lastName: 'O\'Brien',
    email: 'mobrien@email.com',
    location: 'Portland, OR',
    language: 'en',
    lifetimeValue: 85,
    ordersCount: 1,
    lastOrderDate: '2025-09-12T10:00:00Z',
    tags: ['At Risk'],
    subscriptionOptIn: false,
    createdAt: '2025-09-12T10:00:00Z',
  },
];

// Mock Deals
export const mockDeals: Deal[] = [
  {
    id: 'd1',
    pipelineId: 'p1',
    stageId: 's1',
    title: 'Maria Rodriguez - Hormonal Balance Package',
    leadId: 'l1',
    estimatedValue: 150,
    currency: 'USD',
    createdAt: '2026-01-10T14:30:00Z',
    status: 'open',
    tags: ['Hormonal Balance'],
    daysInStage: 3,
  },
  {
    id: 'd2',
    pipelineId: 'p1',
    stageId: 's2',
    title: 'James Wilson - Energy Supplement Bundle',
    leadId: 'l2',
    estimatedValue: 200,
    currency: 'USD',
    createdAt: '2026-01-08T10:15:00Z',
    expectedCloseDate: '2026-01-20T00:00:00Z',
    status: 'open',
    tags: ['Energy Boost'],
    daysInStage: 5,
  },
  {
    id: 'd3',
    pipelineId: 'p1',
    stageId: 's3',
    title: 'Aisha Patel - VIP Metabolic Program',
    leadId: 'l3',
    estimatedValue: 500,
    currency: 'USD',
    createdAt: '2026-01-05T16:20:00Z',
    expectedCloseDate: '2026-01-18T00:00:00Z',
    status: 'open',
    tags: ['Metabolic Health', 'VIP'],
    daysInStage: 8,
  },
  {
    id: 'd4',
    pipelineId: 'p1',
    stageId: 's2',
    title: 'Elena Gonzalez - Sleep Support Kit',
    leadId: 'l5',
    estimatedValue: 120,
    currency: 'USD',
    createdAt: '2026-01-07T12:00:00Z',
    status: 'open',
    tags: ['Sleep Support'],
    daysInStage: 6,
  },
  {
    id: 'd5',
    pipelineId: 'p1',
    stageId: 's1',
    title: 'David Kim - Stress Relief Package',
    leadId: 'l4',
    estimatedValue: 175,
    currency: 'USD',
    createdAt: '2026-01-12T08:45:00Z',
    status: 'open',
    tags: ['Stress Relief'],
    daysInStage: 1,
  },
];

// Mock Lists
export const mockLists: List[] = [
  {
    id: 'list1',
    name: 'All Leads',
    type: 'dynamic',
    entityType: 'Lead',
    count: mockLeads.length,
    createdAt: '2025-01-01T10:00:00Z',
  },
  {
    id: 'list2',
    name: 'VIP Customers',
    type: 'dynamic',
    entityType: 'Customer',
    filterDefinition: [
      { field: 'lifetimeValue', operator: 'greater_than', value: 400 },
    ],
    count: 1,
    createdAt: '2025-03-15T10:00:00Z',
  },
  {
    id: 'list3',
    name: 'Inactive Customers (90+ days)',
    description: 'Customers who haven\'t ordered in over 90 days',
    type: 'dynamic',
    entityType: 'Customer',
    filterDefinition: [
      { field: 'lastOrderDate', operator: 'less_than', value: '2025-10-15' },
    ],
    count: 1,
    lastUsed: '2026-01-10T10:00:00Z',
    createdAt: '2025-04-01T10:00:00Z',
  },
];

// Mock Activities
export const mockActivities: Activity[] = [
  {
    id: 'a1',
    entityType: 'Lead',
    entityId: 'l1',
    type: 'status_change',
    timestamp: '2026-01-11T09:00:00Z',
    createdBy: '3',
    description: 'Status changed to Contacted',
  },
  {
    id: 'a2',
    entityType: 'Customer',
    entityId: 'c2',
    type: 'note',
    timestamp: '2026-01-10T15:30:00Z',
    createdBy: '2',
    description: 'Sent follow-up email about new product line',
  },
  {
    id: 'a3',
    entityType: 'Lead',
    entityId: 'l2',
    type: 'email_sent',
    timestamp: '2026-01-09T11:30:00Z',
    createdBy: '2',
    description: 'Sent product catalog and pricing',
  },
];

// Mock Newsletters
export const mockNewsletters: Newsletter[] = [
  {
    id: 'n1',
    name: 'January Wellness Newsletter',
    subject: 'Start 2026 with Renewed Energy',
    status: 'sent',
    segmentId: 'list1',
    sentAt: '2026-01-05T08:00:00Z',
    metrics: {
      opens: 245,
      clicks: 87,
      unsubscribes: 3,
      recipients: 320,
    },
  },
  {
    id: 'n2',
    name: 'Reactivation Campaign',
    subject: 'We miss you! Special offer inside',
    status: 'scheduled',
    segmentId: 'list3',
    scheduledAt: '2026-01-15T09:00:00Z',
  },
];

// Mock Integration
export const mockIntegration: IntegrationConnection = {
  id: 'int1',
  type: 'Ecwid',
  status: 'connected',
  connectedAt: '2025-12-01T10:00:00Z',
  metadata: {
    storeId: '12345678',
    storeName: 'Salud Wellness Shop',
    lastSync: '2026-01-13T06:00:00Z',
  },
};

// Mock Billing
export const mockBilling: BillingSubscription = {
  id: 'sub1',
  planId: 'pro',
  planName: 'Pro Plan',
  status: 'active',
  renewalDate: '2026-02-01T00:00:00Z',
  seats: 3,
  price: 99,
  currency: 'USD',
};

// Mock Dashboard Data
export const mockDashboardData: DashboardData = {
  kpis: {
    newLeads: {
      label: 'New Leads',
      value: 23,
      delta: 15.3,
      deltaLabel: 'vs last week',
      format: 'number',
    },
    newCustomers: {
      label: 'New Customers',
      value: 8,
      delta: 12.5,
      deltaLabel: 'vs last week',
      format: 'number',
    },
    revenue: {
      label: 'Revenue',
      value: 3450,
      delta: 8.7,
      deltaLabel: 'vs last week',
      format: 'currency',
    },
    newsletterPerformance: {
      label: 'Newsletter Open Rate',
      value: 76,
      delta: 3.2,
      deltaLabel: 'vs last campaign',
      format: 'percentage',
    },
  },
  pipelineOverview: [
    { stageId: 's1', stageName: 'New', count: 2, value: 325 },
    { stageId: 's2', stageName: 'Contacted', count: 2, value: 320 },
    { stageId: 's3', stageName: 'Qualified', count: 1, value: 500 },
    { stageId: 's4', stageName: 'Proposal Sent', count: 0, value: 0 },
    { stageId: 's5', stageName: 'Converted', count: 0, value: 0 },
  ],
  recentActivities: mockActivities,
};
