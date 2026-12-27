import React from 'react';
import { MapPin, ShieldCheck, BadgePercent, Headphones } from 'lucide-react';
import { valuesData } from '../data/company';

const iconMap = {
  MapPin: MapPin,
  ShieldCheck: ShieldCheck,
  BadgePercent: BadgePercent,
  Headphones: Headphones
};

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-widest bg-amber-100 text-amber-800 inline-block">
            The SHUNMUGA PROMOTERS Assurance
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Why Choose <span className="text-amber-600">SHUNMUGA PROMOTERS</span>?
          </h2>
          <p className="text-slate-600 text-base leading-relaxed">
            Over 15 years of delivering architectural perfection, transparent documentation, and trusted living spaces across Chennai.
          </p>
        </div>

        {/* 4 Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {valuesData.map((item, idx) => {
            const IconComponent = iconMap[item.icon] || ShieldCheck;
            return (
              <div
                key={idx}
                className="group bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-amber-500/10 text-amber-600 group-hover:bg-amber-600 group-hover:text-white transition-all duration-300 mb-6 shadow-inner">
                    <IconComponent className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-amber-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-amber-700">
                  <span>Verified Standard</span>
                  <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
