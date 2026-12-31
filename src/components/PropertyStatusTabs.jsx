import React from 'react';
import { CheckCircle2, Ban } from 'lucide-react';

export default function PropertyStatusTabs({
  value = 'active',
  onChange,
  activeCount = 0,
  soldCount = 0
}) {
  const tabs = [
    {
      id: 'active',
      label: 'Active',
      count: activeCount,
      icon: CheckCircle2,
      activeClass: 'bg-amber-600 text-white shadow-sm shadow-amber-600/25',
      badgeActiveClass: 'bg-white/20 text-white',
      badgeInactiveClass: 'bg-slate-200/80 text-slate-600'
    },
    {
      id: 'sold',
      label: 'Sold',
      count: soldCount,
      icon: Ban,
      activeClass: 'bg-slate-900 text-white shadow-sm',
      badgeActiveClass: 'bg-white/20 text-white',
      badgeInactiveClass: 'bg-slate-200/80 text-slate-600'
    }
  ];

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-slate-100">
      <div className="flex flex-col">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Listing Status
        </span>
        <span className="text-[11px] text-slate-400">
          Switch between currently available and sold properties
        </span>
      </div>

      <div
        role="tablist"
        aria-label="Property Listing Status"
        className="grid grid-cols-2 sm:inline-flex items-center p-1 bg-slate-100 rounded-xl border border-slate-200/80 gap-1 w-full sm:w-auto"
      >
        {tabs.map((tab) => {
          const isSelected = value === tab.id;
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => onChange(tab.id)}
              className={`inline-flex items-center justify-center space-x-2 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                isSelected
                  ? tab.activeClass
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/70'
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span>{tab.label}</span>
              <span
                className={`px-1.5 py-0.5 rounded-md text-[10px] font-extrabold leading-none ${
                  isSelected ? tab.badgeActiveClass : tab.badgeInactiveClass
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
