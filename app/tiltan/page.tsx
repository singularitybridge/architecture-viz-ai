'use client';

import { useEffect } from 'react';
import dynamic from 'next/dynamic';
import { Sidebar } from '@/components/Sidebar';
import { Header } from '@/components/Header';
import { DetailsPanel } from '@/components/DetailsPanel';
import { useSceneStore } from '@/store/use-scene-store';
import { tiltanScene } from '@/lib/tiltan-data';

// Dynamically import Scene3D with SSR disabled
const Scene3DClient = dynamic(() => import('@/components/Scene3DClient').then(mod => ({ default: mod.Scene3DClient })), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-slate-950">
      <div className="text-slate-400 animate-pulse">Loading 3D scene...</div>
    </div>
  ),
});

export default function TiltanPage() {
  const loadConfig = useSceneStore((state) => state.loadConfig);

  useEffect(() => {
    // Load Tiltan scene on mount
    loadConfig(tiltanScene);
  }, [loadConfig]);

  return (
    <div className="h-screen w-screen overflow-hidden bg-slate-950">
      <Header />
      <div className="flex h-[calc(100vh-64px)] w-full">
        <Sidebar />
        <div className="flex-1 relative">
          <Scene3DClient />
          <DetailsPanel />
        </div>
      </div>
    </div>
  );
}
