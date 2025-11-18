import { SceneConfig } from '@/types';

export const demoScene: SceneConfig = {
  nodes: [
    // Customer-Facing AI Agents - Floating characters at left
    {
      id: 'agent-cv-reviewer',
      label: 'CV Reviewer Agent',
      type: 'ai-agent',
      position: { x: -6, y: 2, z: 1 },
      connections: ['core-system'],
      metadata: {
        status: 'online',
        description: 'AI agent analyzing and reviewing candidate CVs',
        metrics: {
          'CVs Reviewed': 1847,
          'Avg Time': '2.3s',
          'Match Score': '89%'
        }
      }
    },
    {
      id: 'agent-candidate-support',
      label: 'Candidate Support Agent',
      type: 'ai-agent',
      position: { x: -8, y: 2.5, z: -1 },
      connections: ['core-system'],
      metadata: {
        status: 'online',
        description: 'AI agent providing support to candidates',
        metrics: {
          'Conversations': 342,
          'Avg Response': '1.1s',
          'Satisfaction': '96%'
        }
      }
    },

    // Core AI Agent System - Central Hub (elevated, center)
    {
      id: 'core-system',
      label: 'AI Agent System',
      type: 'api',
      position: { x: -2, y: 1, z: 0 },
      connections: ['hr-api', 'ai-orchestration'],
      metadata: {
        status: 'online',
        description: 'Core CV processing AI agent orchestration system',
        metrics: {
          'Active Agents': 2,
          'Requests/sec': 1420,
          'Latency': '28ms',
          'Uptime': '99.97%'
        }
      }
    },

    // HR API Integration - Right side
    {
      id: 'hr-api',
      label: 'HR API',
      type: 'integration-service',
      position: { x: 4, y: 1, z: 2 },
      connections: ['core-system', 'hr-database'],
      metadata: {
        status: 'online',
        description: 'Human Resources API for candidate and position management',
        metrics: {
          'Open Positions': 47,
          'Active Candidates': 892,
          'API Calls/min': 450
        }
      }
    },

    // HR Database - Ground level front right
    {
      id: 'hr-database',
      label: 'HR Database',
      type: 'database',
      position: { x: 4, y: 0, z: 4 },
      connections: ['hr-api'],
      metadata: {
        status: 'online',
        description: 'Database storing candidate profiles and job positions',
        metrics: {
          'Candidate Records': '12.4K',
          'Job Postings': 247,
          'Storage': '5.2GB'
        }
      }
    },

    // AI Orchestration Layer - Elevated right
    {
      id: 'ai-orchestration',
      label: 'AI Orchestration',
      type: 'ai-service',
      position: { x: 2, y: 1.5, z: -2 },
      connections: ['core-system', 'openai', 'claude'],
      metadata: {
        status: 'online',
        description: 'AI orchestration for CV analysis and candidate support',
        metrics: {
          'Requests/min': 2340,
          'Avg Tokens': 920,
          'Models Active': 2
        }
      }
    },

    // LLM Providers - Floating high above
    {
      id: 'openai',
      label: 'OpenAI',
      type: 'llm',
      position: { x: 5, y: 3.5, z: -3 },
      connections: ['ai-orchestration'],
      metadata: {
        status: 'online',
        description: 'GPT-4 for CV parsing and analysis',
        metrics: {
          'Model': 'GPT-4 Turbo',
          'Usage': '62%'
        }
      }
    },
    {
      id: 'claude',
      label: 'Claude',
      type: 'llm',
      position: { x: -1, y: 3.5, z: -4 },
      connections: ['ai-orchestration'],
      metadata: {
        status: 'online',
        description: 'Claude for candidate interaction and support',
        metrics: {
          'Model': 'Claude 3.5 Sonnet',
          'Usage': '38%'
        }
      }
    },

    // CV Storage - Ground level front left
    {
      id: 'cv-storage',
      label: 'CV Storage',
      type: 'database',
      position: { x: -2, y: 0, z: 3 },
      connections: ['core-system'],
      metadata: {
        status: 'online',
        description: 'Document storage for candidate CVs and resumes',
        metrics: {
          'CVs Stored': '8.9K',
          'Formats': 'PDF, DOCX',
          'Storage': '12.3GB'
        }
      }
    },
  ],
  connections: [
    // Customer-Facing Agents to Core System
    { id: 'conn-cv-reviewer', source: 'agent-cv-reviewer', target: 'core-system', bidirectional: true, active: true },
    { id: 'conn-candidate-support', source: 'agent-candidate-support', target: 'core-system', bidirectional: true, active: true },

    // Core System to HR API
    { id: 'conn-hr-api', source: 'core-system', target: 'hr-api', bidirectional: true, active: true },

    // Core System to AI Orchestration
    { id: 'conn-ai-orch', source: 'core-system', target: 'ai-orchestration', bidirectional: true, active: true },

    // Core System to CV Storage
    { id: 'conn-cv-storage', source: 'core-system', target: 'cv-storage', bidirectional: true, active: true },

    // HR API to HR Database
    { id: 'conn-hr-db', source: 'hr-api', target: 'hr-database', bidirectional: true, active: true },

    // AI Orchestration to LLMs
    { id: 'conn-openai', source: 'ai-orchestration', target: 'openai', bidirectional: true, active: true },
    { id: 'conn-claude', source: 'ai-orchestration', target: 'claude', bidirectional: true, active: true },
  ]
};
