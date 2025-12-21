'use client';

import dynamic from 'next/dynamic';

const Scene3DClient = dynamic(
  () => import('@/components/Scene3DClient').then(mod => ({ default: mod.Scene3DClient })),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full flex items-center justify-center bg-[#0a0a0f]">
        <div className="text-slate-400 animate-pulse">Loading scene...</div>
      </div>
    ),
  }
);

export default function Home() {
  return (
    <div className="h-screen w-screen overflow-hidden bg-[#0a0a0f]">
      <Scene3DClient />
    </div>
  );
}
