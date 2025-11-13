'use client';

import { Grid3x3, Tag, BarChart3, Eye, EyeOff } from 'lucide-react';
import { useSceneStore } from '@/store/use-scene-store';
import { NODE_COLORS, NODE_LABELS } from '@/types';
import { cn } from '@/lib/utils';

export function Sidebar() {
  const nodes = useSceneStore((state) => state.nodes);
  const connections = useSceneStore((state) => state.connections);
  const showGrid = useSceneStore((state) => state.showGrid);
  const showLabels = useSceneStore((state) => state.showLabels);
  const toggleGrid = useSceneStore((state) => state.toggleGrid);
  const toggleLabels = useSceneStore((state) => state.toggleLabels);

  const aiAgents = nodes.filter(n => n.type === 'ai-agent').length;
  const systems = nodes.length - aiAgents;
  const activeConnections = connections.filter(c => c.active).length;

  return (
    <aside className="w-80 border-r border-slate-700 bg-slate-900/95 backdrop-blur-md p-6 space-y-6 overflow-y-auto">
      {/* View Controls */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-slate-100 flex items-center gap-2">
          <Eye className="w-4 h-4" />
          View Controls
        </h2>
        <div className="space-y-2">
          <button
            onClick={toggleGrid}
            className={cn(
              "w-full px-3 py-2 text-sm rounded-md transition-colors text-left flex items-center gap-2",
              showGrid
                ? "bg-blue-500/20 text-blue-300 hover:bg-blue-500/30"
                : "bg-slate-800/50 text-slate-400 hover:bg-slate-800"
            )}
          >
            <Grid3x3 className="w-4 h-4" />
            {showGrid ? 'Hide' : 'Show'} Grid
          </button>
          <button
            onClick={toggleLabels}
            className={cn(
              "w-full px-3 py-2 text-sm rounded-md transition-colors text-left flex items-center gap-2",
              showLabels
                ? "bg-blue-500/20 text-blue-300 hover:bg-blue-500/30"
                : "bg-slate-800/50 text-slate-400 hover:bg-slate-800"
            )}
          >
            {showLabels ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            {showLabels ? 'Hide' : 'Show'} Labels
          </button>
        </div>
      </section>

      {/* Statistics */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-slate-100 flex items-center gap-2">
          <BarChart3 className="w-4 h-4" />
          Statistics
        </h2>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between items-center p-2 bg-slate-800/30 rounded">
            <span className="text-slate-400">AI Agents</span>
            <span className="font-semibold text-blue-400">{aiAgents}</span>
          </div>
          <div className="flex justify-between items-center p-2 bg-slate-800/30 rounded">
            <span className="text-slate-400">Connected Systems</span>
            <span className="font-semibold text-slate-100">{systems}</span>
          </div>
          <div className="flex justify-between items-center p-2 bg-slate-800/30 rounded">
            <span className="text-slate-400">Active Connections</span>
            <span className="font-semibold text-emerald-400">{activeConnections}</span>
          </div>
        </div>
      </section>

      {/* Legend */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-slate-100 flex items-center gap-2">
          <Tag className="w-4 h-4" />
          Node Types
        </h2>
        <div className="space-y-2">
          {Object.entries(NODE_LABELS).map(([type, label]) => (
            <div key={type} className="flex items-center gap-2 text-sm">
              <div
                className="w-3 h-3 rounded"
                style={{ backgroundColor: NODE_COLORS[type as keyof typeof NODE_COLORS] }}
              />
              <span className="text-slate-300">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Instructions */}
      <section className="space-y-2 pt-6 border-t border-slate-800">
        <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
          Controls
        </h3>
        <div className="space-y-1 text-xs text-slate-500">
          <p>• Click and drag to orbit</p>
          <p>• Scroll to zoom</p>
          <p>• Right-click drag to pan</p>
          <p>• Click nodes to select</p>
        </div>
      </section>
    </aside>
  );
}
