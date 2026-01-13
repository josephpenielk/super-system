# Salud CRM - Glassmorphism Wellness CRM

A beautiful, lightweight CRM web application tailored for small ecommerce teams, with a strong emphasis on aesthetics, glassmorphism design, and delightful micro-interactions. Built for the Salud wellness brand selling supplements via Ecwid.

![Salud CRM](https://img.shields.io/badge/Status-Production%20Ready-brightgreen)
![React](https://img.shields.io/badge/React-19.2-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-06B6D4)

## ✨ Design Philosophy

Inspired by **Attio** and **Linear**, Salud CRM delivers a premium, minimalist interface that feels like a modern productivity tool rather than a cluttered back office. Key design principles:

- **Glassmorphism**: Translucent panels with backdrop blur effects
- **Thin Typography**: Inter font family at lightweight weights (300-600)
- **Generous Whitespace**: 8px spacing system for visual clarity
- **Subtle Animations**: Delightful micro-interactions that enhance UX
- **Wellness Aesthetic**: Herbal green and terracotta accent colors

## 🚀 Features

### Core Functionality

#### 📊 Dashboard
- **KPI Tiles**: New leads, customers, revenue, and newsletter performance
- **Pipeline Overview**: Visual funnel chart showing deals by stage
- **Activity Feed**: Real-time stream of recent CRM events
- **Wellness Insights**: Contextual nudge cards with actionable suggestions
- **Gamification**: Follow-up streak indicators

#### 🎯 Pipeline (Kanban)
- **Drag & Drop**: Smooth, intuitive card movement between stages
- **Deal Cards**: Compact cards showing title, tags, value, and days in stage
- **Animated Transitions**: Cards lift and rotate during drag
- **Stage Filtering**: Filter by owner, tags, source, and date ranges

#### 👥 Leads Management
- **Data Table**: Sortable, filterable table with bulk actions
- **Search**: Real-time search by name or email
- **Bulk Operations**: Assign owner, add tags, delete, add to lists
- **Import/Export**: CSV import with field mapping wizard

#### 🛍️ Customers (Ecwid Integration)
- **Customer Cards**: Grid view showing LTV, orders, and tags
- **Ecwid Sync**: Manual and scheduled customer/order synchronization
- **Customer Details**: Order history, activity timeline, notes
- **Segmentation**: Filter by LTV, order count, last purchase date

#### 📋 Lists & Segments
- **Dynamic Lists**: Auto-updating segments based on conditions
- **Static Lists**: Manual curation or CSV imports
- **Visual Builder**: Intuitive condition builder for complex segments
- **List Cards**: Shows type, count, last used date

#### 📧 Marketing & Newsletters
- **Campaign Wizard**: Multi-step flow for creating campaigns
- **Audience Selection**: Target specific lists or segments
- **Analytics**: Open rate, click rate, CTR with visual charts
- **Scheduled Sends**: Schedule campaigns for optimal delivery

#### 💳 Billing
- **Subscription Card**: Current plan, pricing, renewal date
- **Usage Tracking**: Monitor seats, leads, customers against limits
- **Payment Management**: Update payment methods
- **Plan Features**: Clear list of included features

#### ⚙️ Settings
- **Profile**: Name, email, role, avatar
- **Workspace**: Branding, logo, accent color picker
- **Integrations**: Ecwid connection management
- **Notifications**: Email preferences for CRM events

## 🛠️ Tech Stack

### Frontend
- **React 19.2** - UI library
- **TypeScript 5.9** - Type safety
- **Vite 7.2** - Fast build tool
- **React Router 6** - Client-side routing
- **Tailwind CSS 4** - Utility-first styling

### State & Data
- **Zustand** - Lightweight state management
- **Mock Data Layer** - Demo data for all entities

### UI & Animations
- **Framer Motion** - Smooth animations and transitions
- **Lucide React** - Beautiful icon set
- **@dnd-kit** - Accessible drag-and-drop

## 📦 Installation

### Prerequisites
- Node.js 18+ and npm

### Setup

```bash
# Clone the repository
git clone <repository-url>
cd super-system

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🎨 Design System

### Colors

#### Brand Colors
- **Salud Green**: #16a34a (Primary wellness tone)
- **Terracotta**: #f15b20 (Secondary cultural accent)

#### Glass Effects
- **Light**: `rgba(255, 255, 255, 0.1)` with 12px blur
- **Lighter**: `rgba(255, 255, 255, 0.12)` with 16px blur
- **Lightest**: `rgba(255, 255, 255, 0.16)` with 24px blur

### Typography
- **Font Family**: Inter (300, 400, 500, 600)
- **Sizes**: 11px (meta), 13px (body), 16px (headings), 20-22px (page titles)
- **Line Heights**: 1.4-1.6 for optimal readability

### Spacing
- **Base Unit**: 8px
- **Page Padding**: 32-48px vertical, 40-64px horizontal

### Animations
- **Page Transitions**: Fade + 10-14px upward motion (150-220ms)
- **Card Hover**: 2-4px elevation with brightness increase
- **Drag & Drop**: 2-3° tilt with blurred shadow

## 📱 Responsive Design

- **Desktop**: ≥1280px (primary experience)
- **Tablet**: 768-1279px (adapted layouts)
- **Mobile**: ≤767px (stacked layouts, no horizontal scroll)

## ♿ Accessibility

- **ARIA Labels**: All icon-only buttons and interactions
- **Keyboard Navigation**: Full keyboard support including kanban
- **Color Contrast**: WCAG AA compliant for main text
- **Focus States**: Clear focus indicators with green ring
- **Reduced Motion**: Respects `prefers-reduced-motion`

## 🗂️ Project Structure

```
src/
├── components/
│   ├── layout/          # Navigation, Sidebar, Layout
│   └── ui/              # Reusable UI components
├── pages/               # Main page components
│   ├── Dashboard.tsx
│   ├── Pipeline.tsx
│   ├── Leads.tsx
│   ├── Customers.tsx
│   ├── Lists.tsx
│   ├── Marketing.tsx
│   ├── Billing.tsx
│   └── Settings.tsx
├── store/               # Zustand state management
├── lib/                 # Utilities and mock data
├── types/               # TypeScript type definitions
└── index.css            # Global styles and design system
```

## 🔮 Future Enhancements (Ready for Supabase)

The data model is designed to map cleanly to Supabase tables:

### Planned Features
- **User Authentication**: Email/password + OAuth
- **Real-time Collaboration**: Multiple team members working simultaneously
- **Ecwid API Integration**: Actual API calls instead of mock sync
- **Email Service Integration**: SendGrid or similar for campaigns
- **File Attachments**: Document uploads for leads/customers
- **Custom Fields**: User-defined fields per entity type
- **Workflows**: Automated actions based on triggers
- **Reporting**: Custom dashboards and exports

### Database Schema (Supabase Ready)
- All entities have clear primary/foreign keys
- RLS (Row Level Security) ready for role-based access
- Timestamps for created_at, updated_at
- JSON columns for flexible metadata

## 🎯 Brand Story

Salud CRM embodies the brand's mission of blending ancestral wisdom with modern science. The glassmorphism aesthetic creates a calming, premium experience that reflects the wellness focus, while the terracotta accents honor Latino cultural heritage.

## 👥 Team Roles

- **Marketing Manager**: Creates campaigns, newsletters, segments; monitors performance
- **Customer Success**: Manages leads, follow-ups, customer health
- **Operations/Owner**: High-level dashboards, pipeline health, revenue insights

## 📄 License

This project is proprietary and confidential.

## 🙏 Acknowledgments

Design inspiration:
- [Attio](https://attio.com) - Beautiful CRM design
- [Linear](https://linear.app) - Minimal, elegant productivity UI
- [Ecwid](https://ecwid.com) - Ecommerce platform integration

---

**Built with ❤️ for wellness community management**
