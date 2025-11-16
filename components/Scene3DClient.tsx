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
        position: [12, 12, 12],
        fov: 50,
      }}
      className="w-full h-full"
      gl={{
        antialias: true,
        toneMapping: ACESFilmicToneMapping,
        toneMappingExposure: 1.0,
        outputColorSpace: LinearSRGBColorSpace,
      }}
      dpr={[1, 2]}
      shadows="soft"
    >
      {/* Bright, clean background */}
      <color attach="background" args={['#f8fafc']} />

      {/* Environment for subtle reflections */}
      <Environment preset="city" environmentIntensity={0.4} />

      {/* Lighting */}
      <SceneLighting />

      {/* Ground plane for shadows */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1, 0]} receiveShadow>
        <planeGeometry args={[50, 50]} />
        <shadowMaterial transparent opacity={0.15} />
      </mesh>

      {/* Decorative particles around the scene */}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i / 12) * Math.PI * 2;
        const radius = 12 + Math.random() * 3;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const y = Math.random() * 6 - 1;

        return (
          <mesh key={`particle-${i}`} position={[x, y, z]}>
            <sphereGeometry args={[0.1, 8, 8]} />
            <meshStandardMaterial
              color="#3b82f6"
              transparent
              opacity={0.4}
              metalness={0.8}
              roughness={0.2}
            />
          </mesh>
        );
      })}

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

      {/* Camera Controls - optimized for front-facing view */}
      <OrbitControls
        makeDefault
        minDistance={12}
        maxDistance={30}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={Math.PI / 1.8}
        enableDamping
        dampingFactor={0.05}
        rotateSpeed={0.4}
        zoomSpeed={0.8}
      />
    </Canvas>
  );
}
