'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import { Vector3 } from 'three';
import { Connection, Position } from '@/types';

interface ConnectionLineProps {
  connection: Connection;
  sourcePos: Position;
  targetPos: Position;
}

export function ConnectionLine({ connection, sourcePos, targetPos }: ConnectionLineProps) {
  const lineRef = useRef<any>(null);

  // Create curved path
  const points = useMemo(() => {
    const start = new Vector3(sourcePos.x, sourcePos.y, sourcePos.z);
    const end = new Vector3(targetPos.x, targetPos.y, targetPos.z);

    // Calculate midpoint with slight upward arc
    const mid = new Vector3(
      (start.x + end.x) / 2,
      (start.y + end.y) / 2 + 0.5,
      (start.z + end.z) / 2
    );

    // Simple bezier curve
    const curve: Vector3[] = [];
    const segments = 20;

    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const point = new Vector3(
        (1 - t) * (1 - t) * start.x + 2 * (1 - t) * t * mid.x + t * t * end.x,
        (1 - t) * (1 - t) * start.y + 2 * (1 - t) * t * mid.y + t * t * end.y,
        (1 - t) * (1 - t) * start.z + 2 * (1 - t) * t * mid.z + t * t * end.z
      );
      curve.push(point);
    }

    return curve;
  }, [sourcePos, targetPos]);

  // Subtle animate opacity for active connections
  useFrame((state) => {
    if (lineRef.current && connection.active) {
      const pulse = Math.sin(state.clock.elapsedTime * 1.5) * 0.1;
      lineRef.current.material.opacity = 0.5 + pulse;
    }
  });

  const lineColor = connection.active ? '#3b82f6' : '#cbd5e1';
  const lineOpacity = connection.active ? 0.6 : 0.3;

  return (
    <Line
      ref={lineRef}
      points={points}
      color={lineColor}
      lineWidth={connection.active ? 2 : 1.5}
      transparent
      opacity={lineOpacity}
    />
  );
}
