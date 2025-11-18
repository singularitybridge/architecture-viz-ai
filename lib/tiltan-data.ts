import { SceneConfig } from '@/types';

export const tiltanScene: SceneConfig = {
  nodes: [
    // Student Interface Layer - Ground level back
    {
      id: 'student-portal',
      label: 'Student Portal',
      type: 'web-app',
      position: { x: -8, y: 0, z: -4 },
      connections: ['ai-orchestrator'],
      metadata: {
        status: 'online',
        description: 'Student-facing web interface',
        metrics: {
          'Active Students': 1847,
          'Sessions Today': 3241
        }
      }
    },
    {
      id: 'admin-dashboard',
      label: 'Admin Dashboard',
      type: 'web-app',
      position: { x: -8, y: 0, z: 0 },
      connections: ['ai-orchestrator'],
      metadata: {
        status: 'online',
        description: 'Administrative control panel',
        metrics: {
          'Active Admins': 12,
          'Tasks Pending': 27
        }
      }
    },

    // AI Orchestration Hub - Central elevated
    {
      id: 'ai-orchestrator',
      label: 'AI Agent Hub',
      type: 'ai-service',
      position: { x: -2, y: 2, z: -2 },
      connections: ['student-portal', 'admin-dashboard', 'sage', 'scribe', 'compass', 'nexus'],
      metadata: {
        status: 'online',
        description: 'Central AI agent orchestration system',
        metrics: {
          'Agents Active': 4,
          'Requests/min': 2840,
          'Avg Response': '1.2s'
        }
      }
    },

    // Custom AI Agents - Mid elevation tier
    {
      id: 'sage',
      label: 'Sage',
      type: 'ai-service',
      position: { x: 2, y: 1.5, z: -4 },
      connections: ['ai-orchestrator', 'moodle'],
      metadata: {
        status: 'online',
        description: 'Learning Management Agent - Moodle integration',
        metrics: {
          'Courses Managed': 147,
          'Student Queries': '842/day',
          'Sync Status': 'Real-time'
        }
      }
    },
    {
      id: 'scribe',
      label: 'Scribe',
      type: 'ai-service',
      position: { x: 6, y: 1.5, z: -3 },
      connections: ['ai-orchestrator', 'wordpress'],
      metadata: {
        status: 'online',
        description: 'Content Management Agent - WordPress integration',
        metrics: {
          'Posts Published': 284,
          'Content Updates': '127/week',
          'SEO Score': '94/100'
        }
      }
    },
    {
      id: 'compass',
      label: 'Compass',
      type: 'ai-service',
      position: { x: 2, y: 1.5, z: 2 },
      connections: ['ai-orchestrator', 'crm'],
      metadata: {
        status: 'online',
        description: 'Lead Management Agent - CRM integration',
        metrics: {
          'Active Leads': 1247,
          'Conversion Rate': '18.4%',
          'Follow-ups': '89/day'
        }
      }
    },
    {
      id: 'nexus',
      label: 'Nexus',
      type: 'ai-service',
      position: { x: 6, y: 1.5, z: 3 },
      connections: ['ai-orchestrator', 'moodle', 'wordpress', 'crm'],
      metadata: {
        status: 'online',
        description: 'Cross-Platform Integration Agent - Unified data sync',
        metrics: {
          'Systems Synced': 3,
          'Data Points': '24.8K',
          'Sync Frequency': '5min'
        }
      }
    },

    // Platform Layer - Ground level front
    {
      id: 'moodle',
      label: 'Moodle LMS',
      type: 'integration',
      position: { x: -1, y: 0, z: 5 },
      connections: ['sage', 'nexus'],
      metadata: {
        status: 'online',
        description: 'Learning Management System',
        metrics: {
          'Total Courses': 147,
          'Active Enrollments': 5842,
          'Assignments': 1274,
          'Completion Rate': '76.3%'
        }
      }
    },
    {
      id: 'wordpress',
      label: 'WordPress Site',
      type: 'integration',
      position: { x: 4, y: 0, z: 5 },
      connections: ['scribe', 'nexus'],
      metadata: {
        status: 'online',
        description: 'Educational content website',
        metrics: {
          'Total Posts': 842,
          'Pages': 127,
          'Monthly Visitors': '42.8K',
          'Engagement': '3.2min avg'
        }
      }
    },
    {
      id: 'crm',
      label: 'CRM System',
      type: 'integration',
      position: { x: 9, y: 0, z: 4 },
      connections: ['compass', 'nexus'],
      metadata: {
        status: 'online',
        description: 'Lead & student relationship management',
        metrics: {
          'Total Contacts': 8247,
          'Active Leads': 1247,
          'Conversion Rate': '18.4%',
          'Pipeline Value': '$428K'
        }
      }
    },

    // Data & Analytics Layer - Ground level center
    {
      id: 'analytics-db',
      label: 'Analytics DB',
      type: 'database',
      position: { x: -2, y: 0, z: 2 },
      connections: ['ai-orchestrator'],
      metadata: {
        status: 'online',
        description: 'Centralized analytics and reporting database',
        metrics: {
          'Total Records': '1.8M',
          'Daily Updates': '48.2K',
          'Storage': '124GB'
        }
      }
    },

    // LLM Backend - Floating high
    {
      id: 'llm-provider',
      label: 'LLM Provider',
      type: 'llm',
      position: { x: -2, y: 4, z: -2 },
      connections: ['ai-orchestrator'],
      metadata: {
        status: 'online',
        description: 'AI language model backend (GPT-4 / Claude)',
        metrics: {
          'Model': 'GPT-4 Turbo',
          'Tokens/day': '2.4M',
          'Avg Latency': '850ms'
        }
      }
    },
  ],
  connections: [
    // User interfaces to AI Hub
    { id: 'conn-1', source: 'student-portal', target: 'ai-orchestrator', bidirectional: true, active: true },
    { id: 'conn-2', source: 'admin-dashboard', target: 'ai-orchestrator', bidirectional: true, active: true },

    // AI Hub to Custom Agents
    { id: 'conn-3', source: 'ai-orchestrator', target: 'sage', bidirectional: true, active: true },
    { id: 'conn-4', source: 'ai-orchestrator', target: 'scribe', bidirectional: true, active: true },
    { id: 'conn-5', source: 'ai-orchestrator', target: 'compass', bidirectional: true, active: true },
    { id: 'conn-6', source: 'ai-orchestrator', target: 'nexus', bidirectional: true, active: true },

    // AI Hub to Analytics
    { id: 'conn-7', source: 'ai-orchestrator', target: 'analytics-db', bidirectional: true, active: true },

    // AI Hub to LLM
    { id: 'conn-8', source: 'ai-orchestrator', target: 'llm-provider', bidirectional: true, active: true },

    // Sage to Moodle
    { id: 'conn-9', source: 'sage', target: 'moodle', bidirectional: true, active: true },

    // Scribe to WordPress
    { id: 'conn-10', source: 'scribe', target: 'wordpress', bidirectional: true, active: true },

    // Compass to CRM
    { id: 'conn-11', source: 'compass', target: 'crm', bidirectional: true, active: true },

    // Nexus to all platforms (cross-platform sync)
    { id: 'conn-12', source: 'nexus', target: 'moodle', bidirectional: true, active: true },
    { id: 'conn-13', source: 'nexus', target: 'wordpress', bidirectional: true, active: true },
    { id: 'conn-14', source: 'nexus', target: 'crm', bidirectional: true, active: true },
  ]
};
