import { useEffect, useState } from 'react';
import { companyInfo } from '../data/companyData';

/**
 * Brief, accessible corporate preloader that fades out once initial frame renders.
 */
export default function Preloader() {
  const [phase, setPhase] = useState('loading');

  useEffect(() => {
    const fadeTimer = setTimeout(() => setPhase('fading'), 450);
    const doneTimer = setTimeout(() => setPhase('done'), 900);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  if (phase === 'done') return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-slate-950 transition-opacity duration-500 ${
        phase === 'fading' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="flex items-center gap-3 mb-5">
        <div className="h-10 w-10 rounded-lg bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-600/30 animate-pulse">
          <svg
            viewBox="0 0 32 32"
            fill="none"
            className="w-6 h-6 text-white"
            aria-hidden="true"
          >
            <path
              d="M7 8l9 17L25 8"
              stroke="currentColor"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <span className="text-xl font-bold tracking-tight text-white">
          {companyInfo.name}
        </span>
      </div>
      <div className="w-40 h-1 rounded-full bg-slate-800 overflow-hidden">
        <div className="h-full bg-gradient-to-r from-blue-500 to-amber-400 rounded-full animate-[progressFill_0.5s_ease-out_forwards] origin-left" />
      </div>
    </div>
  );
}
