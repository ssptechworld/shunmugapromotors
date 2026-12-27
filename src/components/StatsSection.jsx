import React from 'react';
import { statsData } from '../data/company';

export default function StatsSection() {
  return (
    <section className="py-16 dark-gradient-bg text-white relative overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center divide-y lg:divide-y-0 lg:divide-x divide-slate-800">
          {statsData.map((stat, idx) => (
            <div key={idx} className={`p-6 ${idx !== 0 ? 'pt-8 lg:pt-6' : ''}`}>
              <div className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-200 mb-2 font-mono">
                {stat.value}
              </div>
              <div className="text-base font-bold text-white mb-1">
                {stat.label}
              </div>
              <div className="text-xs text-slate-400 max-w-[200px] mx-auto">
                {stat.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
