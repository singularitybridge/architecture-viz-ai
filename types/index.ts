export type NodeType = 'ai-agent' | 'web-app' | 'mobile-app' | 'api' | 'database' | 'crm' | 'analytics' | 'ai-service' | 'llm' | 'integration-service' | 'integration' | 'custom';

export interface Position {
  x: number;
  y: number;
  z: number;
}

export interface Connection {
  id: string;
  source: string;
  target: string;
  bidirectional?: boolean;
  active?: boolean;
}

export interface Node {
  id: string;
  label: string;
  type: NodeType;
  position: Position;
  connections: string[]; // IDs of connected nodes
  metadata?: {
    status?: 'online' | 'offline' | 'idle';
    description?: string;
    metrics?: Record<string, any>;
  };
}

export interface SceneConfig {
  nodes: Node[];
  connections: Connection[];
}

export const NODE_COLORS: Record<NodeType, string> = {
  'ai-agent': '#3b82f6',    // blue-500
  'web-app': '#8b5cf6',     // violet-500
  'mobile-app': '#ec4899',  // pink-500
  'api': '#06b6d4',         // cyan-500
  'database': '#10b981',    // emerald-500
  'crm': '#f59e0b',         // amber-500
  'analytics': '#6366f1',   // indigo-500
  'ai-service': '#a855f7',  // purple-500
  'llm': '#f97316',         // orange-500
  'integration-service': '#84cc16', // lime-500
  'integration': '#facc15', // yellow-400
  'custom': '#64748b',      // slate-500
};

export const NODE_LABELS: Record<NodeType, string> = {
  'ai-agent': 'AI Agent',
  'web-app': 'Web App',
  'mobile-app': 'Mobile App',
  'api': 'API',
  'database': 'Database',
  'crm': 'CRM',
  'analytics': 'Analytics',
  'ai-service': 'AI Service',
  'llm': 'LLM',
  'integration-service': 'Integration Service',
  'integration': 'Integration',
  'custom': 'Custom',
};
