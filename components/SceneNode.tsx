'use client';

import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import { Mesh } from 'three';
import { Node, NODE_COLORS } from '@/types';
import { useSceneStore } from '@/store/use-scene-store';
import { ServerStackModel } from './ServerStackModel';
import { RobotAgentModel } from './RobotAgentModel';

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

  // Gentle floating animation for AI-related nodes
  useFrame((state) => {
    if (meshRef.current && (isAIAgent || isLLM || isAIService)) {
      const floatOffset = Math.sin(state.clock.elapsedTime * 0.8 + node.position.x) * 0.15;
      meshRef.current.position.y = floatOffset;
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
      {/* Use 3D models for API and AI Agent nodes, regular mesh for others */}
      {isAPI ? (
        <group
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
        >
          <ServerStackModel
            position={[0, 0, 0]}
            scale={0.8}
            hovered={hovered}
            selected={isSelected}
          />
        </group>
      ) : isAIAgent ? (
        <group
          onPointerOver={(e) => {
            e.stopPropagation();
            setHovered(true);
            document.body.style.cursor = 'pointer';
          }}
          onPointerOut={() => {
            setHovered(false);
            document.body.style.cursor = 'default';
          }}
        >
          <RobotAgentModel
            position={[0, 0, 0]}
            scale={0.6}
            hovered={hovered}
            selected={isSelected}
            onClick={(e) => {
              if (e) e.stopPropagation();
              selectNode(isSelected ? null : node.id);
            }}
          />
        </group>
      ) : (
        <mesh
          ref={meshRef}
          scale={scale}
          rotation={[0, 0, 0]}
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
        {/* 3D boxes with substantial depth for isometric view */}
        {isDatabase ? (
          // Database: Flat wide box (data layer)
          <>
            <boxGeometry args={[nodeSize * 1.2, nodeSize * 0.6, nodeSize * 1.2]} />
            <meshStandardMaterial
              color={baseColor}
              metalness={0.1}
              roughness={0.4}
              transparent
              opacity={0.95}
            />
          </>
        ) : isAIService || isAIAgent ? (
          // AI Services: Medium tall box
          <>
            <boxGeometry args={[nodeSize * 1.2, nodeSize * 1.5, nodeSize * 1.2]} />
            <meshStandardMaterial
              color={baseColor}
              metalness={0.1}
              roughness={0.4}
              transparent
              opacity={0.95}
            />
          </>
        ) : isLLM ? (
          // LLMs: Small elevated boxes
          <>
            <boxGeometry args={[nodeSize * 0.7, nodeSize * 0.7, nodeSize * 0.7]} />
            <meshStandardMaterial
              color={baseColor}
              metalness={0.15}
              roughness={0.3}
              transparent
              opacity={0.9}
            />
          </>
        ) : isIntegrationService ? (
          // Integration framework: Medium box
          <>
            <boxGeometry args={[nodeSize * 1.0, nodeSize * 1.2, nodeSize * 1.0]} />
            <meshStandardMaterial
              color={baseColor}
              metalness={0.1}
              roughness={0.4}
              transparent
              opacity={0.95}
            />
          </>
        ) : isIntegration ? (
          // Integration services: Small boxes
          <>
            <boxGeometry args={[nodeSize * 0.7, nodeSize * 0.8, nodeSize * 0.7]} />
            <meshStandardMaterial
              color={baseColor}
              metalness={0.1}
              roughness={0.4}
              transparent
              opacity={0.9}
            />
          </>
        ) : (
          // Default: Standard box
          <>
            <boxGeometry args={[nodeSize * 1.0, nodeSize * 1.2, nodeSize * 1.0]} />
            <meshStandardMaterial
              color={baseColor}
              metalness={0.1}
              roughness={0.4}
              transparent
              opacity={0.95}
            />
          </>
        )}
        </mesh>
      )}

      {/* Subtle selection indicator - outline box (only for non-API nodes) */}
      {isSelected && !isAPI && (
        <mesh>
          <boxGeometry args={[
            (isLLM || isIntegration ? nodeSize * 0.85 : nodeSize * 1.3),
            (isDatabase ? nodeSize * 0.8 : isLLM || isIntegration ? nodeSize * 0.9 : nodeSize * 1.6),
            (isLLM || isIntegration ? nodeSize * 0.85 : nodeSize * 1.3)
          ]} />
          <meshBasicMaterial
            color="#3b82f6"
            transparent
            opacity={0.2}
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
