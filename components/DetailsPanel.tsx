'use client';

import { X, Activity, Network, Info } from 'lucide-react';
import { useSceneStore } from '@/store/use-scene-store';
import { NODE_LABELS, NODE_COLORS } from '@/types';
import { cn } from '@/lib/utils';

export function DetailsPanel() {
  const nodes = useSceneStore((state) => state.nodes);
  const connections = useSceneStore((state) => state.connections);
  const selectedNodeId = useSceneStore((state) => state.selectedNodeId);
  const selectNode = useSceneStore((state) => state.selectNode);

  const selectedNode = nodes.find((n) => n.id === selectedNodeId);

  if (!selectedNode) return null;

  const nodeConnections = connections.filter(
    (c) => c.source === selectedNodeId || c.target === selectedNodeId
  );

  const connectedNodeIds = nodeConnections.map((c) =>
    c.source === selectedNodeId ? c.target : c.source
  );

  const connectedNodes = nodes.filter((n) => connectedNodeIds.includes(n.id));

  return (
    <div className="fixed bottom-6 right-6 w-96 bg-slate-900/98 backdrop-blur-md border border-slate-700 rounded-lg shadow-2xl animate-in slide-in-from-bottom-4 duration-200">
      {/* Header */}
      <div className="p-4 border-b border-slate-700 flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <div
              className="w-3 h-3 rounded"
              style={{ backgroundColor: NODE_COLORS[selectedNode.type] }}
            />
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">
              {NODE_LABELS[selectedNode.type]}
            </span>
          </div>
          <h3 className="text-lg font-semibold text-slate-100">
            {selectedNode.label}
          </h3>
        </div>
        <button
          onClick={() => selectNode(null)}
          className="p-1 hover:bg-slate-800 rounded transition-colors"
        >
          <X className="w-4 h-4 text-slate-400" />
        </button>
      </div>

      {/* Content */}
      <div className="p-4 space-y-4 max-h-96 overflow-y-auto">
        {/* Status */}
        {selectedNode.metadata?.status && (
          <div className="flex items-center gap-2">
            <Activity
              className={cn(
                "w-4 h-4",
                selectedNode.metadata.status === 'online' && "text-emerald-400",
                selectedNode.metadata.status === 'offline' && "text-red-400",
                selectedNode.metadata.status === 'idle' && "text-amber-400"
              )}
            />
            <span className="text-sm text-slate-300 capitalize">
              {selectedNode.metadata.status}
            </span>
          </div>
        )}

        {/* Description */}
        {selectedNode.metadata?.description && (
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
              <Info className="w-3 h-3" />
              Description
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              {selectedNode.metadata.description}
            </p>
          </div>
        )}

        {/* Metrics */}
        {selectedNode.metadata?.metrics && (
          <div className="space-y-2">
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Metrics
            </h4>
            <div className="space-y-1">
              {Object.entries(selectedNode.metadata.metrics).map(([key, value]) => (
                <div key={key} className="flex justify-between items-center p-2 bg-slate-800/30 rounded text-sm">
                  <span className="text-slate-400">{key}</span>
                  <span className="font-semibold text-slate-100">{value}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Connections */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
            <Network className="w-3 h-3" />
            Connected to ({connectedNodes.length})
          </div>
          <div className="space-y-1">
            {connectedNodes.map((node) => (
              <button
                key={node.id}
                onClick={() => selectNode(node.id)}
                className="w-full flex items-center gap-2 p-2 bg-slate-800/30 hover:bg-slate-800/50 rounded text-sm transition-colors text-left"
              >
                <div
                  className="w-2 h-2 rounded"
                  style={{ backgroundColor: NODE_COLORS[node.type] }}
                />
                <span className="text-slate-300">{node.label}</span>
                <span className="text-xs text-slate-500 ml-auto">
                  {NODE_LABELS[node.type]}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
