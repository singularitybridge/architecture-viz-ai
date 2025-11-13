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
  const isLLM = node.type === 'llm';
  const isIntegration = node.type === 'integration';
  const isAPI = node.type === 'api';
  const isDatabase = node.type === 'database';
  const isAIService = node.type === 'ai-service';
  const isIntegrationService = node.type === 'integration-service';

  // Floating animation for AI-related nodes
  useFrame((state) => {
    if (meshRef.current && (isAIAgent || isLLM || isAIService)) {
      meshRef.current.position.y = node.position.y + Math.sin(state.clock.elapsedTime * 0.5) * 0.12;
    }
  });

  const baseColor = NODE_COLORS[node.type];
  const scale = isSelected ? 1.15 : hovered ? 1.1 : 1.0;

  // Size based on hierarchy
  const getNodeSize = () => {
    if (isAPI) return 1.0; // Central hub - largest
    if (isDatabase || isAIService || isIntegrationService) return 0.85;
    if (isLLM || isIntegration) return 0.65; // Smaller service nodes
    return 0.75; // Default size
  };

  const nodeSize = getNodeSize();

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
        {/* Shape based on node type - flat shaded for clarity */}
        {isAPI ? (
          // Central API hub: Large octahedron
          <>
            <octahedronGeometry args={[nodeSize, 0]} />
            <meshLambertMaterial
              color={baseColor}
              flatShading
            />
          </>
        ) : isDatabase ? (
          // Database: Cylinder with flat faces
          <>
            <cylinderGeometry args={[nodeSize * 0.6, nodeSize * 0.6, nodeSize * 1.2, 8]} />
            <meshLambertMaterial
              color={baseColor}
              flatShading
            />
          </>
        ) : isAIService || isAIAgent ? (
          // AI Services: Icosahedron (floating)
          <>
            <icosahedronGeometry args={[nodeSize * 0.7, 0]} />
            <meshLambertMaterial
              color={baseColor}
              flatShading
            />
          </>
        ) : isLLM ? (
          // LLMs: Low-poly spheres
          <>
            <sphereGeometry args={[nodeSize * 0.5, 8, 6]} />
            <meshLambertMaterial
              color={baseColor}
              flatShading
            />
          </>
        ) : isIntegrationService ? (
          // Integration framework: Dodecahedron
          <>
            <dodecahedronGeometry args={[nodeSize * 0.6, 0]} />
            <meshLambertMaterial
              color={baseColor}
              flatShading
            />
          </>
        ) : isIntegration ? (
          // Integration services: Tetrahedrons
          <>
            <tetrahedronGeometry args={[nodeSize * 0.5, 0]} />
            <meshLambertMaterial
              color={baseColor}
              flatShading
            />
          </>
        ) : (
          // Default: Box
          <>
            <boxGeometry args={[nodeSize * 0.9, nodeSize * 0.9, nodeSize * 0.9]} />
            <meshLambertMaterial
              color={baseColor}
              flatShading
            />
          </>
        )}
      </mesh>

      {/* Subtle selection indicator */}
      {isSelected && (
        <mesh scale={scale * 1.12}>
          {isAPI ? (
            <octahedronGeometry args={[nodeSize, 0]} />
          ) : isDatabase ? (
            <cylinderGeometry args={[nodeSize * 0.6, nodeSize * 0.6, nodeSize * 1.2, 16]} />
          ) : isAIService || isAIAgent ? (
            <icosahedronGeometry args={[nodeSize * 0.7, 1]} />
          ) : isLLM ? (
            <sphereGeometry args={[nodeSize * 0.5, 16, 16]} />
          ) : isIntegrationService ? (
            <dodecahedronGeometry args={[nodeSize * 0.6, 0]} />
          ) : isIntegration ? (
            <tetrahedronGeometry args={[nodeSize * 0.5, 0]} />
          ) : (
            <boxGeometry args={[nodeSize * 0.9, nodeSize * 0.9, nodeSize * 0.9]} />
          )}
          <meshBasicMaterial
            color="#ffffff"
            transparent
            opacity={0.25}
            wireframe
          />
        </mesh>
      )}

      {/* Label - clean typography */}
      {showLabels && (
        <Text
          position={[0, nodeSize * 1.5, 0]}
          fontSize={0.28}
          color="#1e293b"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.02}
          outlineColor="#ffffff"
        >
          {node.label}
        </Text>
      )}
    </group>
  );
}
