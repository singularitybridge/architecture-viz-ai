'use client';

import { Canvas } from '@react-three/fiber';
import { OrbitControls, Grid } from '@react-three/drei';
import { useSceneStore } from '@/store/use-scene-store';
import { SceneNode } from './SceneNode';
import { ConnectionLine } from './ConnectionLine';
import { SceneLighting } from './SceneLighting';

export function Scene3D() {
  const nodes = useSceneStore((state) => state.nodes);
  const connections = useSceneStore((state) => state.connections);
  const showGrid = useSceneStore((state) => state.showGrid);

  return (
    <Canvas
      camera={{
        position: [0, 8, 15],
        fov: 50,
      }}
      className="w-full h-full"
    >
      {/* Lighting */}
      <SceneLighting />

      {/* Grid */}
      {showGrid && (
        <Grid
          args={[50, 50]}
          cellSize={1}
          cellThickness={0.5}
          cellColor="#475569"
          sectionSize={5}
          sectionThickness={1}
          sectionColor="#64748b"
          fadeDistance={30}
          fadeStrength={1}
          followCamera={false}
          infiniteGrid={false}
          position={[0, 0, 0]}
        />
      )}

      {/* Nodes */}
      {nodes.map((node) => (
        <SceneNode key={node.id} node={node} />
      ))}

      {/* Connections */}
      {connections.map((connection) => {
        const sourceNode = nodes.find(n => n.id === connection.source);
        const targetNode = nodes.find(n => n.id === connection.target);

        if (!sourceNode || !targetNode) return null;

        return (
          <ConnectionLine
            key={connection.id}
            connection={connection}
            sourcePos={sourceNode.position}
            targetPos={targetNode.position}
          />
        );
      })}

      {/* Camera Controls */}
      <OrbitControls
        makeDefault
        minDistance={8}
        maxDistance={30}
        minPolarAngle={Math.PI / 6}
        maxPolarAngle={Math.PI / 2.2}
        enableDamping
        dampingFactor={0.05}
        rotateSpeed={0.5}
        zoomSpeed={0.8}
      />
    </Canvas>
  );
}
