import React from 'react';
import PropertyCard from './PropertyCard';
import { SearchX, RotateCcw } from 'lucide-react';

export default function PropertyGrid({
  properties,
  onQuickEnquire,
  onResetFilters,
  emptyTitle = 'No Properties Found',
  emptyMessage = "We couldn't find any SHANMUGA PROMOTERS listings matching your search filters. Try adjusting your location, price, or property preferences."
}) {
  if (!properties || properties.length === 0) {
    return (
      <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-sm space-y-4 my-8">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-amber-50 text-amber-600">
          <SearchX className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-bold text-slate-900">{emptyTitle}</h3>
        <p className="text-sm text-slate-500 max-w-md mx-auto">
          {emptyMessage}
        </p>
        {onResetFilters && (
          <div className="pt-2">
            <button
              onClick={onResetFilters}
              className="inline-flex items-center space-x-2 px-6 py-2.5 rounded-xl font-bold text-xs text-white bg-slate-900 hover:bg-amber-600 transition-colors shadow-md"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset All Filters</span>
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {properties.map((property) => (
        <PropertyCard
          key={property.id}
          property={property}
          onQuickEnquire={onQuickEnquire}
        />
      ))}
    </div>
  );
}
