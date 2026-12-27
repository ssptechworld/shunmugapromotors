import React, { useState } from 'react';
import { Search, MapPin, Building, IndianRupee, RotateCcw } from 'lucide-react';
import { locationsList, propertyTypesList, priceRangesList } from '../data/properties';

export default function SearchBar({ onSearch, initialFilters = {} }) {
  const [location, setLocation] = useState(initialFilters.location || 'All Locations');
  const [propertyType, setPropertyType] = useState(initialFilters.propertyType || 'All Types');
  const [priceRangeIndex, setPriceRangeIndex] = useState(initialFilters.priceRangeIndex || 0);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch({
        location,
        propertyType,
        priceRangeIndex: Number(priceRangeIndex)
      });
    }
  };

  const handleReset = () => {
    setLocation('All Locations');
    setPropertyType('All Types');
    setPriceRangeIndex(0);
    if (onSearch) {
      onSearch({
        location: 'All Locations',
        propertyType: 'All Types',
        priceRangeIndex: 0
      });
    }
  };

  return (
    <div className="bg-white rounded-3xl p-4 sm:p-6 shadow-2xl border border-slate-200/80 glass-card">
      <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
        
        {/* Location Dropdown */}
        <div className="space-y-1.5">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 flex items-center space-x-1.5">
            <MapPin className="w-3.5 h-3.5 text-amber-600" />
            <span>Location</span>
          </label>
          <select
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full px-4 py-3 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all font-medium text-slate-800"
          >
            {locationsList.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>

        {/* Property Type Dropdown */}
        <div className="space-y-1.5">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 flex items-center space-x-1.5">
            <Building className="w-3.5 h-3.5 text-amber-600" />
            <span>Property Type</span>
          </label>
          <select
            value={propertyType}
            onChange={(e) => setPropertyType(e.target.value)}
            className="w-full px-4 py-3 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all font-medium text-slate-800"
          >
            {propertyTypesList.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        {/* Budget Dropdown */}
        <div className="space-y-1.5">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 flex items-center space-x-1.5">
            <IndianRupee className="w-3.5 h-3.5 text-amber-600" />
            <span>Budget</span>
          </label>
          <select
            value={priceRangeIndex}
            onChange={(e) => setPriceRangeIndex(e.target.value)}
            className="w-full px-4 py-3 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all font-medium text-slate-800"
          >
            {priceRangesList.map((range, idx) => (
              <option key={range.label} value={idx}>
                {range.label}
              </option>
            ))}
          </select>
        </div>

        {/* Submit & Reset Button */}
        <div className="flex items-center gap-2">
          <button
            type="submit"
            className="flex-1 flex items-center justify-center space-x-2 py-3 px-6 font-bold text-sm text-white bg-amber-600 hover:bg-amber-700 rounded-xl shadow-lg shadow-amber-600/30 active:scale-98 transition-all cursor-pointer"
          >
            <Search className="w-4 h-4" />
            <span>Search</span>
          </button>

          {(location !== 'All Locations' || propertyType !== 'All Types' || Number(priceRangeIndex) !== 0) && (
            <button
              type="button"
              onClick={handleReset}
              className="p-3 text-slate-500 hover:text-slate-800 bg-slate-100 rounded-xl hover:bg-slate-200 transition-colors"
              title="Reset Filters"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          )}
        </div>

      </form>
    </div>
  );
}
