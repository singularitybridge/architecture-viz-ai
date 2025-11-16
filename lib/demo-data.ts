import { SceneConfig } from '@/types';

export const demoScene: SceneConfig = {
  nodes: [
    // Frontend Layer - Ground level at back
    {
      id: 'ui',
      label: 'AI Agent UI',
      type: 'web-app',
      position: { x: -7, y: 0, z: -3 },
      connections: ['api'],
      metadata: {
        status: 'online',
        description: 'Web interface for AI agent management',
        metrics: {
          'Active Users': 142,
          'Response Time': '180ms'
        }
      }
    },

    // Backend Layer - Central Hub (elevated, center)
    {
      id: 'api',
      label: 'Agent Hub API',
      type: 'api',
      position: { x: -2, y: 1, z: 0 },
      connections: ['ui', 'mongodb', 'vercel-ai', 'integrations-fw'],
      metadata: {
        status: 'online',
        description: 'Core API orchestrating AI agents and integrations',
        metrics: {
          'Requests/sec': 2840,
          'Latency': '32ms',
          'Uptime': '99.99%'
        }
      }
    },

    // Data Layer - Ground level front
    {
      id: 'mongodb',
      label: 'MongoDB',
      type: 'database',
      position: { x: -2, y: 0, z: 3 },
      connections: ['api'],
      metadata: {
        status: 'online',
        description: 'Primary database for agent data and conversations',
        metrics: {
          'Collections': 12,
          'Documents': '2.4M',
          'Storage': '18.5GB'
        }
      }
    },

    // AI Orchestration Layer - Elevated right
    {
      id: 'vercel-ai',
      label: 'Vercel AI',
      type: 'ai-service',
      position: { x: 4, y: 1.5, z: -1 },
      connections: ['api', 'openai', 'gemini', 'claude'],
      metadata: {
        status: 'online',
        description: 'AI SDK orchestrating multiple LLM providers',
        metrics: {
          'Requests/min': 3420,
          'Avg Tokens': 850,
          'Models Active': 3
        }
      }
    },

    // LLM Providers - Floating high above
    {
      id: 'openai',
      label: 'OpenAI',
      type: 'llm',
      position: { x: 7, y: 3.5, z: -3 },
      connections: ['vercel-ai'],
      metadata: {
        status: 'online',
        description: 'GPT-4 and GPT-3.5 models',
        metrics: {
          'Model': 'GPT-4 Turbo',
          'Usage': '45%'
        }
      }
    },
    {
      id: 'gemini',
      label: 'Gemini',
      type: 'llm',
      position: { x: 4, y: 4, z: -4 },
      connections: ['vercel-ai'],
      metadata: {
        status: 'online',
        description: 'Google Gemini Pro models',
        metrics: {
          'Model': 'Gemini 1.5 Pro',
          'Usage': '28%'
        }
      }
    },
    {
      id: 'claude',
      label: 'Claude',
      type: 'llm',
      position: { x: 1, y: 3.5, z: -3 },
      connections: ['vercel-ai'],
      metadata: {
        status: 'online',
        description: 'Anthropic Claude models',
        metrics: {
          'Model': 'Claude 3.5 Sonnet',
          'Usage': '27%'
        }
      }
    },

    // Integration Layer - Mid elevation right front
    {
      id: 'integrations-fw',
      label: 'Integrations Framework',
      type: 'integration-service',
      position: { x: 4, y: 1, z: 2 },
      connections: ['api', 'jira', 'notion', 'github'],
      metadata: {
        status: 'online',
        description: 'Manages third-party integrations',
        metrics: {
          'Active Integrations': 3,
          'Sync Status': 'Live'
        }
      }
    },

    // Integration Services - Low elevation front
    {
      id: 'jira',
      label: 'Jira',
      type: 'integration',
      position: { x: 7, y: 0.5, z: 4 },
      connections: ['integrations-fw'],
      metadata: {
        status: 'online',
        description: 'Project management and issue tracking',
        metrics: {
          'Projects': 24,
          'Issues Synced': 1847
        }
      }
    },
    {
      id: 'notion',
      label: 'Notion',
      type: 'integration',
      position: { x: 4, y: 0.5, z: 5 },
      connections: ['integrations-fw'],
      metadata: {
        status: 'online',
        description: 'Documentation and knowledge base',
        metrics: {
          'Pages': 342,
          'Last Sync': '2min ago'
        }
      }
    },
    {
      id: 'github',
      label: 'GitHub',
      type: 'integration',
      position: { x: 1, y: 0.5, z: 4 },
      connections: ['integrations-fw'],
      metadata: {
        status: 'online',
        description: 'Code repository and version control',
        metrics: {
          'Repositories': 18,
          'Commits Today': 47
        }
      }
    },
  ],
  connections: [
    // Frontend to Backend
    { id: 'conn-1', source: 'ui', target: 'api', bidirectional: true, active: true },

    // Backend to Data
    { id: 'conn-2', source: 'api', target: 'mongodb', bidirectional: true, active: true },

    // Backend to AI Layer
    { id: 'conn-3', source: 'api', target: 'vercel-ai', bidirectional: true, active: true },

    // AI Layer - Vercel AI to LLMs
    { id: 'conn-4', source: 'vercel-ai', target: 'openai', bidirectional: true, active: true },
    { id: 'conn-5', source: 'vercel-ai', target: 'gemini', bidirectional: true, active: true },
    { id: 'conn-6', source: 'vercel-ai', target: 'claude', bidirectional: true, active: true },

    // Backend to Integrations
    { id: 'conn-7', source: 'api', target: 'integrations-fw', bidirectional: true, active: true },

    // Integrations Framework to Services
    { id: 'conn-8', source: 'integrations-fw', target: 'jira', bidirectional: true, active: true },
    { id: 'conn-9', source: 'integrations-fw', target: 'notion', bidirectional: true, active: true },
    { id: 'conn-10', source: 'integrations-fw', target: 'github', bidirectional: true, active: true },
  ]
};
