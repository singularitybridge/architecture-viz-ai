'use client';

import { Canvas } from '@react-three/fiber';
import { OrbitControls, Grid, Environment, Stars } from '@react-three/drei';
import { useSceneStore } from '@/store/use-scene-store';
import { SceneNode } from './SceneNode';
import { ConnectionLine } from './ConnectionLine';
import { SceneLighting } from './SceneLighting';
import { ACESFilmicToneMapping, LinearSRGBColorSpace } from 'three';

export function Scene3DClient() {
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
      gl={{
        antialias: true,
        toneMapping: ACESFilmicToneMapping,
        toneMappingExposure: 1.2,
        outputColorSpace: LinearSRGBColorSpace,
      }}
      dpr={[1, 2]}
      shadows
    >
      {/* Atmospheric effects */}
      <color attach="background" args={['#0f172a']} />
      <Stars
        radius={100}
        depth={50}
        count={1000}
        factor={4}
        saturation={0}
        fade
        speed={0.5}
      />

      {/* Environment for reflections */}
      <Environment preset="night" environmentIntensity={0.3} />

      {/* Lighting */}
      <SceneLighting />

      {/* Enhanced Grid */}
      {showGrid && (
        <Grid
          args={[50, 50]}
          cellSize={1}
          cellThickness={0.8}
          cellColor="#3b82f6"
          sectionSize={5}
          sectionThickness={1.5}
          sectionColor="#60a5fa"
          fadeDistance={35}
          fadeStrength={1}
          followCamera={false}
          infiniteGrid={false}
          position={[0, -0.01, 0]}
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
