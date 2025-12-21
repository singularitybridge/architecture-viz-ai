'use client';

import dynamic from 'next/dynamic';

const ArchitectScene = dynamic(
  () => import('@/components/ArchitectScene').then(mod => ({ default: mod.ArchitectScene })),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full flex items-center justify-center bg-gradient-to-b from-sky-100 to-sky-50">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-slate-300 border-t-slate-600 rounded-full animate-spin" />
          <p className="text-slate-500 font-medium">Loading visualization...</p>
        </div>
      </div>
    ),
  }
);

export default function ArchitectPage() {
  return (
    <div className="h-screen w-screen overflow-hidden bg-gradient-to-b from-sky-100 to-sky-50">
      <ArchitectScene />
    </div>
  );
}
