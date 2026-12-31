import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, SlidersHorizontal, RotateCcw, Building, MapPin, IndianRupee, BedDouble } from 'lucide-react';
import { propertiesData, locationsList, propertyTypesList, priceRangesList, matchesSaleStatus } from '../data/properties';
import PropertyGrid from '../components/PropertyGrid';
import PropertyStatusTabs from '../components/PropertyStatusTabs';
import SEOHead from '../components/SEOHead';

export default function Properties({ onOpenEnquiry }) {
  const [searchParams, setSearchParams] = useSearchParams();

  // Filter States
  const [selectedStatus, setSelectedStatus] = useState(() =>
    searchParams.get('status')?.toLowerCase() === 'sold' ? 'sold' : 'active'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocation, setSelectedLocation] = useState(searchParams.get('location') || 'All Locations');
  const [selectedType, setSelectedType] = useState(
    searchParams.get('propertyType') || searchParams.get('type') || 'All Types'
  );
  const [priceRangeIdx, setPriceRangeIdx] = useState(Number(searchParams.get('priceRange')) || 0);
  const [selectedBedrooms, setSelectedBedrooms] = useState('Any');
  const [sortBy, setSortBy] = useState('featured');

  // Sync URL params on initial mount
  useEffect(() => {
    const loc = searchParams.get('location');
    const type = searchParams.get('propertyType') || searchParams.get('type');
    const pr = searchParams.get('priceRange');
    const st = searchParams.get('status')?.toLowerCase();
    setSelectedStatus(st === 'sold' ? 'sold' : 'active');
    if (loc) setSelectedLocation(loc);
    if (type) setSelectedType(type);
    if (pr) setPriceRangeIdx(Number(pr));
  }, [searchParams]);

  const handleSelectStatus = (status) => {
    const nextStatus = status === 'sold' ? 'sold' : 'active';
    setSelectedStatus(nextStatus);
    const nextParams = new URLSearchParams(searchParams);
    if (nextStatus === 'active') {
      nextParams.delete('status');
    } else {
      nextParams.set('status', nextStatus);
    }
    setSearchParams(nextParams, { replace: true });
  };

  const activeCount = useMemo(
    () => propertiesData.filter((property) => matchesSaleStatus(property, 'active')).length,
    []
  );
  const soldCount = useMemo(
    () => propertiesData.filter((property) => matchesSaleStatus(property, 'sold')).length,
    []
  );

  // Filtered & Sorted Properties computation
  const filteredProperties = useMemo(() => {
    return propertiesData.filter((property) => {
      if (!matchesSaleStatus(property, selectedStatus)) return false;

      // Text Search
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesTitle = property.title.toLowerCase().includes(query);
        const matchesLoc = property.location.toLowerCase().includes(query);
        const matchesAddress = property.address.toLowerCase().includes(query);
        if (!matchesTitle && !matchesLoc && !matchesAddress) return false;
      }

      // Location
      if (selectedLocation !== 'All Locations' && property.location !== selectedLocation) {
        return false;
      }

      // Property Type
      if (selectedType !== 'All Types' && property.propertyType !== selectedType) {
        return false;
      }

      // Price Range
      const currentPriceRange = priceRangesList[priceRangeIdx] || priceRangesList[0];
      if (property.priceNumeric < currentPriceRange.min || property.priceNumeric > currentPriceRange.max) {
        return false;
      }

      // Bedrooms
      if (selectedBedrooms !== 'Any') {
        const requiredBhk = parseInt(selectedBedrooms, 10);
        if (property.bedrooms !== requiredBhk) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.priceNumeric - b.priceNumeric;
      if (sortBy === 'price-high') return b.priceNumeric - a.priceNumeric;
      if (sortBy === 'area-high') return b.area - a.area;
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    });
  }, [selectedStatus, searchQuery, selectedLocation, selectedType, priceRangeIdx, selectedBedrooms, sortBy]);

  const handleReset = () => {
    setSelectedStatus('active');
    setSearchQuery('');
    setSelectedLocation('All Locations');
    setSelectedType('All Types');
    setPriceRangeIdx(0);
    setSelectedBedrooms('Any');
    setSortBy('featured');
    setSearchParams({});
  };

  const isFiltered =
    selectedStatus !== 'active' ||
    searchQuery ||
    selectedLocation !== 'All Locations' ||
    selectedType !== 'All Types' ||
    priceRangeIdx !== 0 ||
    selectedBedrooms !== 'Any';

  return (
    <>
      <SEOHead
        title="Explore Flats & Apartments in Chennai"
        description="Browse all available 2 BHK, 3 BHK, and 4 BHK luxury apartments for sale across Anna Nagar, Velachery, OMR, and prime locations in Chennai."
      />

      <div className="pt-24 pb-20 bg-slate-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header Banner */}
          <div className="mb-8 space-y-2">
            <span className="px-3 py-1 rounded-md text-xs font-bold uppercase tracking-widest bg-amber-100 text-amber-800 inline-block">
              SHANMUGA PROMOTERS Listings
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Properties in <span className="text-amber-600">Chennai</span>
            </h1>
            <p className="text-sm text-slate-600 max-w-xl">
              Filter through our RERA-approved luxury flats and apartments. Find your preferred location, budget, and flat layout.
            </p>
          </div>

          {/* Filter Bar Controls */}
          <div className="bg-white rounded-3xl p-6 shadow-md border border-slate-200/80 mb-8 space-y-6">
            
            {/* Active / Sold Status Toggle */}
            <PropertyStatusTabs
              value={selectedStatus}
              onChange={handleSelectStatus}
              activeCount={activeCount}
              soldCount={soldCount}
            />

            {/* Top Row: Search Input & Sort Dropdown */}
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
              
              {/* Text Search Input */}
              <div className="relative flex-1">
                <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search by project name, address or landmark..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 text-slate-900 transition-all"
                />
              </div>

              {/* Sort By Dropdown */}
              <div className="flex items-center space-x-3 shrink-0">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center space-x-1">
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>Sort By:</span>
                </span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-4 py-3 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 font-semibold text-slate-800"
                >
                  <option value="featured">Featured Projects</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="area-high">Area: Largest First</option>
                </select>
              </div>

            </div>

            {/* Bottom Row: Multi-Filter Selectors */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-slate-100">
              
              {/* Location */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1 flex items-center space-x-1">
                  <MapPin className="w-3.5 h-3.5 text-amber-600" />
                  <span>Location</span>
                </label>
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 font-medium text-slate-800"
                >
                  {locationsList.map((loc) => (
                    <option key={loc} value={loc}>{loc}</option>
                  ))}
                </select>
              </div>

              {/* Property Type */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1 flex items-center space-x-1">
                  <Building className="w-3.5 h-3.5 text-amber-600" />
                  <span>Property Type</span>
                </label>
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 font-medium text-slate-800"
                >
                  {propertyTypesList.map((type) => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              {/* Price Range */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1 flex items-center space-x-1">
                  <IndianRupee className="w-3.5 h-3.5 text-amber-600" />
                  <span>Budget Range</span>
                </label>
                <select
                  value={priceRangeIdx}
                  onChange={(e) => setPriceRangeIdx(Number(e.target.value))}
                  className="w-full px-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 font-medium text-slate-800"
                >
                  {priceRangesList.map((range, idx) => (
                    <option key={range.label} value={idx}>{range.label}</option>
                  ))}
                </select>
              </div>

              {/* Bedrooms */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1 flex items-center space-x-1">
                  <BedDouble className="w-3.5 h-3.5 text-amber-600" />
                  <span>Bedrooms (BHK)</span>
                </label>
                <select
                  value={selectedBedrooms}
                  onChange={(e) => setSelectedBedrooms(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 font-medium text-slate-800"
                >
                  <option value="Any">Any BHK</option>
                  <option value="2">2 BHK</option>
                  <option value="3">3 BHK</option>
                  <option value="4">4 BHK</option>
                </select>
              </div>

            </div>

            {/* Active Filters Pill Bar & Results Count */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs">
              <div className="text-slate-600 font-medium">
                Showing <span className="font-extrabold text-slate-900">{filteredProperties.length}</span> {selectedStatus} {filteredProperties.length === 1 ? 'property' : 'properties'} found
              </div>

              {isFiltered && (
                <button
                  onClick={handleReset}
                  className="flex items-center space-x-1 text-amber-700 font-bold hover:text-amber-800 bg-amber-50 px-3 py-1.5 rounded-lg border border-amber-200"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Clear All Filters</span>
                </button>
              )}
            </div>

          </div>

          {/* Properties Grid Component */}
          <PropertyGrid
            properties={filteredProperties}
            onQuickEnquire={onOpenEnquiry}
            onResetFilters={handleReset}
            emptyTitle={selectedStatus === 'sold' ? 'No Sold Properties Found' : 'No Properties Found'}
            emptyMessage={
              selectedStatus === 'sold'
                ? 'No properties found in the Sold category matching your current filters. Switch to Active to view available properties.'
                : "We couldn't find any SHANMUGA PROMOTERS listings matching your search filters. Try adjusting your location, price, or property preferences."
            }
          />

        </div>
      </div>
    </>
  );
}
