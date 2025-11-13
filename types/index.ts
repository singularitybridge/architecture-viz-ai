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

// Vibrant, clear colors for bright background
export const NODE_COLORS: Record<NodeType, string> = {
  'ai-agent': '#3b82f6',        // Frontend - primary blue
  'web-app': '#3b82f6',         // Frontend - primary blue
  'mobile-app': '#3b82f6',      // Frontend - primary blue
  'api': '#1d4ed8',             // Backend - darker blue
  'database': '#4f46e5',        // Data - indigo
  'crm': '#475569',             // External - slate
  'analytics': '#475569',       // External - slate
  'ai-service': '#7c3aed',      // AI orchestration - purple
  'llm': '#a78bfa',             // LLM - lighter purple
  'integration-service': '#f59e0b', // Integration hub - amber
  'integration': '#fbbf24',     // Integration service - amber
  'custom': '#64748b',          // Custom - slate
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
