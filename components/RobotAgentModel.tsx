'use client';

import { useRef, useEffect, useState, useMemo, useCallback } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF, useAnimations } from '@react-three/drei';
import { Group } from 'three';
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js';

interface RobotAgentModelProps {
  position: [number, number, number];
  scale?: number;
  hovered?: boolean;
  selected?: boolean;
  onClick?: () => void;
}

export function RobotAgentModel({
  position,
  scale = 1,
  hovered = false,
  selected = false,
  onClick
}: RobotAgentModelProps) {
  const groupRef = useRef<Group>(null);
  const { scene, animations } = useGLTF('/models/robot-agent.glb');
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Clone the scene properly to preserve animations (memoized to avoid re-cloning)
  const clonedScene = useMemo(() => clone(scene), [scene]);

  const { actions } = useAnimations(animations, clonedScene);
  const [isPlayingHello, setIsPlayingHello] = useState(false);

  // Play idle animation by default
  useEffect(() => {
    if (!actions) return;

    const idleAnimation = actions['Idle_7'] || actions['Idle_9'];

    if (idleAnimation && !isPlayingHello) {
      idleAnimation.reset().setLoop(2201, Infinity).play();
    }

    return () => {
      idleAnimation?.stop();
    };
  }, [actions, isPlayingHello]);

  // Handle click to play hello animation (memoized to prevent recreating on every render)
  const handleClick = useCallback((e: any) => {
    e?.stopPropagation();

    if (!actions || isPlayingHello) return;

    const helloAnimation = actions['Big_Wave_Hello'];
    const idleAnimation = actions['Idle_7'] || actions['Idle_9'];

    if (helloAnimation) {
      setIsPlayingHello(true);

      // Stop idle
      idleAnimation?.stop();

      // Play hello once
      helloAnimation.reset().setLoop(2200, 1).play();

      // Clear any existing timeout
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      // Return to idle after hello animation completes
      const duration = helloAnimation.getClip().duration;
      timeoutRef.current = setTimeout(() => {
        helloAnimation.stop();
        idleAnimation?.reset().setLoop(2201, Infinity).play();
        setIsPlayingHello(false);
      }, duration * 1000);
    }

    onClick?.();
  }, [actions, isPlayingHello, onClick]);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  // Gentle floating animation
  useFrame((state) => {
    if (groupRef.current) {
      const floatOffset = Math.sin(state.clock.elapsedTime * 0.8 + position[0]) * 0.15;
      groupRef.current.position.y = floatOffset;
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  const finalScale = selected ? scale * 1.15 : hovered ? scale * 1.1 : scale;

  return (
    <group ref={groupRef} position={position} onClick={handleClick}>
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
useGLTF.preload('/models/robot-agent.glb');
