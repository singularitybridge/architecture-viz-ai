'use client';

import { usePathname, useRouter } from 'next/navigation';
import { Boxes, Download, Settings, Home, GraduationCap } from 'lucide-react';

export function Header() {
  const pathname = usePathname();
  const router = useRouter();

  const isTiltanView = pathname === '/tiltan';

  return (
    <header className="h-16 border-b border-slate-800 bg-slate-950/90 backdrop-blur-md">
      <div className="h-full px-6 flex items-center justify-between">
        {/* Left section */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-blue-500/20 flex items-center justify-center">
              <Boxes className="w-5 h-5 text-blue-400" />
            </div>
            <h1 className="text-xl font-semibold text-slate-100">
              AI Agent Architecture
            </h1>
          </div>

          {/* Navigation */}
          <nav className="flex items-center gap-2">
            <button
              onClick={() => router.push('/')}
              className={`px-4 py-2 text-sm rounded-md transition-colors flex items-center gap-2 ${
                !isTiltanView
                  ? 'bg-blue-500/20 text-blue-300'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/50'
              }`}
            >
              <Home className="w-4 h-4" />
              Demo
            </button>
            <button
              onClick={() => router.push('/tiltan')}
              className={`px-4 py-2 text-sm rounded-md transition-colors flex items-center gap-2 ${
                isTiltanView
                  ? 'bg-emerald-500/20 text-emerald-300'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/50'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              Tiltan Education
            </button>
          </nav>
        </div>

        {/* Right section */}
        <div className="flex items-center gap-2">
          <button className="px-4 py-2 text-sm text-slate-300 hover:text-slate-100 hover:bg-slate-800/50 rounded-md transition-colors flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export
          </button>
          <button className="px-4 py-2 text-sm text-slate-300 hover:text-slate-100 hover:bg-slate-800/50 rounded-md transition-colors">
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
