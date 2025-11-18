'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import { Group } from 'three';

interface ServerStackModelProps {
  position: [number, number, number];
  scale?: number;
  hovered?: boolean;
  selected?: boolean;
}

export function ServerStackModel({
  position,
  scale = 1,
  hovered = false,
  selected = false
}: ServerStackModelProps) {
  const groupRef = useRef<Group>(null);
  const { scene } = useGLTF('/models/server-stack.glb');

  // Clone the scene to allow multiple instances
  const clonedScene = scene.clone();

  // Gentle floating animation
  useFrame((state) => {
    if (groupRef.current) {
      const floatOffset = Math.sin(state.clock.elapsedTime * 0.8 + position[0]) * 0.15;
      groupRef.current.position.y = floatOffset;
    }
  });

  const finalScale = selected ? scale * 1.15 : hovered ? scale * 1.1 : scale;

  return (
    <group ref={groupRef} position={position}>
      <primitive
        object={clonedScene}
        scale={finalScale}
        castShadow
        receiveShadow
      />
    </group>
  );
}

// Preload the model for better performance
useGLTF.preload('/models/server-stack.glb');
