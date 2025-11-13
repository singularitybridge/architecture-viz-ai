import { create } from 'zustand';
import { Node, Connection, SceneConfig } from '@/types';

interface SceneStore {
  nodes: Node[];
  connections: Connection[];
  selectedNodeId: string | null;
  hoveredNodeId: string | null;
  showGrid: boolean;
  showLabels: boolean;

  // Actions
  setNodes: (nodes: Node[]) => void;
  setConnections: (connections: Connection[]) => void;
  addNode: (node: Node) => void;
  removeNode: (id: string) => void;
  updateNode: (id: string, updates: Partial<Node>) => void;
  selectNode: (id: string | null) => void;
  hoverNode: (id: string | null) => void;
  toggleGrid: () => void;
  toggleLabels: () => void;
  loadConfig: (config: SceneConfig) => void;
  reset: () => void;
}

export const useSceneStore = create<SceneStore>((set) => ({
  nodes: [],
  connections: [],
  selectedNodeId: null,
  hoveredNodeId: null,
  showGrid: true,
  showLabels: true,

  setNodes: (nodes) => set({ nodes }),

  setConnections: (connections) => set({ connections }),

  addNode: (node) => set((state) => ({
    nodes: [...state.nodes, node]
  })),

  removeNode: (id) => set((state) => ({
    nodes: state.nodes.filter(n => n.id !== id),
    connections: state.connections.filter(c => c.source !== id && c.target !== id),
    selectedNodeId: state.selectedNodeId === id ? null : state.selectedNodeId,
  })),

  updateNode: (id, updates) => set((state) => ({
    nodes: state.nodes.map(n => n.id === id ? { ...n, ...updates } : n),
  })),

  selectNode: (id) => set({ selectedNodeId: id }),

  hoverNode: (id) => set({ hoveredNodeId: id }),

  toggleGrid: () => set((state) => ({ showGrid: !state.showGrid })),

  toggleLabels: () => set((state) => ({ showLabels: !state.showLabels })),

  loadConfig: (config) => set({
    nodes: config.nodes,
    connections: config.connections,
    selectedNodeId: null,
  }),

  reset: () => set({
    nodes: [],
    connections: [],
    selectedNodeId: null,
    hoveredNodeId: null,
  }),
}));
