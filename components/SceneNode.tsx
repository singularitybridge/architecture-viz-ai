'use client';

import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import { Mesh } from 'three';
import { Node, NODE_COLORS } from '@/types';
import { useSceneStore } from '@/store/use-scene-store';

interface SceneNodeProps {
  node: Node;
}

export function SceneNode({ node }: SceneNodeProps) {
  const meshRef = useRef<Mesh>(null);
  const [hovered, setHovered] = useState(false);

  const selectedNodeId = useSceneStore((state) => state.selectedNodeId);
  const selectNode = useSceneStore((state) => state.selectNode);
  const showLabels = useSceneStore((state) => state.showLabels);

  const isSelected = selectedNodeId === node.id;
  const isAIAgent = node.type === 'ai-agent';

  // Floating animation for AI agents
  useFrame((state) => {
    if (meshRef.current && isAIAgent) {
      meshRef.current.position.y = node.position.y + Math.sin(state.clock.elapsedTime * 0.5) * 0.15;
    }
  });

  const baseColor = NODE_COLORS[node.type];
  const scale = isSelected ? 1.2 : hovered ? 1.15 : 1.0;

  return (
    <group position={[node.position.x, node.position.y, node.position.z]}>
      {/* Node mesh */}
      <mesh
        ref={meshRef}
        scale={scale}
        onClick={(e) => {
          e.stopPropagation();
          selectNode(isSelected ? null : node.id);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = 'default';
        }}
        castShadow
        receiveShadow
      >
        {isAIAgent ? (
          // AI Agent: Icosahedron with enhanced materials
          <>
            <icosahedronGeometry args={[0.6, 1]} />
            <meshStandardMaterial
              color={baseColor}
              emissive={baseColor}
              emissiveIntensity={isSelected ? 0.6 : hovered ? 0.4 : 0.3}
              metalness={0.3}
              roughness={0.4}
              envMapIntensity={1.5}
            />
          </>
        ) : (
          // Systems: Rounded box with better materials
          <>
            <boxGeometry args={[0.8, 0.8, 0.8]} />
            <meshStandardMaterial
              color={baseColor}
              emissive={baseColor}
              emissiveIntensity={hovered ? 0.2 : 0.1}
              metalness={0.2}
              roughness={0.5}
              envMapIntensity={1.2}
            />
          </>
        )}
      </mesh>

      {/* Selection glow - brighter and more prominent */}
      {isSelected && (
        <>
          <mesh scale={scale * 1.15}>
            {isAIAgent ? (
              <icosahedronGeometry args={[0.6, 1]} />
            ) : (
              <boxGeometry args={[0.8, 0.8, 0.8]} />
            )}
            <meshBasicMaterial
              color="#ffffff"
              transparent
              opacity={0.4}
              wireframe
            />
          </mesh>
          {/* Outer glow */}
          <mesh scale={scale * 1.3}>
            {isAIAgent ? (
              <icosahedronGeometry args={[0.6, 1]} />
            ) : (
              <boxGeometry args={[0.8, 0.8, 0.8]} />
            )}
            <meshBasicMaterial
              color={baseColor}
              transparent
              opacity={0.2}
            />
          </mesh>
        </>
      )}

      {/* Enhanced wireframe overlay for AI agents */}
      {isAIAgent && (
        <mesh scale={scale}>
          <icosahedronGeometry args={[0.6, 1]} />
          <meshBasicMaterial
            color="#60a5fa"
            transparent
            opacity={hovered ? 0.3 : 0.2}
            wireframe
          />
        </mesh>
      )}

      {/* Glow effect for all nodes */}
      <pointLight
        position={[0, 0, 0]}
        intensity={isSelected ? 2.0 : hovered ? 1.0 : 0.5}
        color={baseColor}
        distance={3}
      />

      {/* Label */}
      {showLabels && (
        <Text
          position={[0, isAIAgent ? 1.2 : 1.0, 0]}
          fontSize={0.3}
          color="#f1f5f9"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.05}
          outlineColor="#0f172a"
        >
          {node.label}
        </Text>
      )}
    </group>
  );
}
