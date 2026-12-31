import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, SlidersHorizontal, RotateCcw, MapPin, IndianRupee, Maximize2, MessageSquare, ArrowRight, Phone } from 'lucide-react';
import {
  plotsData,
  plotLocations,
  priceRangesList,
  plotSizeRangesList,
  getLocationsForCategory,
  getListingCountForLocation,
  matchesLocation,
  normalizeLocation,
  matchesSaleStatus
} from '../data/properties';
import { companyInfo } from '../data/company';
import LocationCard from '../components/LocationCard';
import PropertyGrid from '../components/PropertyGrid';
import PropertyStatusTabs from '../components/PropertyStatusTabs';
import SEOHead from '../components/SEOHead';

export default function Plots({ onOpenEnquiry }) {
  const [searchParams, setSearchParams] = useSearchParams();

  const locationsList = useMemo(() => getLocationsForCategory(plotsData, plotLocations), []);

  const resolveLocationParam = useCallback((paramValue) => {
    if (!paramValue) return 'All Locations';
    const matched = locationsList.find(
      (loc) => normalizeLocation(loc) === normalizeLocation(paramValue)
    );
    return matched || paramValue;
  }, [locationsList]);

  const [selectedStatus, setSelectedStatus] = useState(() =>
    searchParams.get('status')?.toLowerCase() === 'sold' ? 'sold' : 'active'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocation, setSelectedLocation] = useState(() =>
    resolveLocationParam(searchParams.get('location'))
  );
  const [priceRangeIdx, setPriceRangeIdx] = useState(Number(searchParams.get('priceRange')) || 0);
  const [plotSizeIdx, setPlotSizeIdx] = useState(Number(searchParams.get('sizeRange')) || 0);
  const [sortBy, setSortBy] = useState('featured');

  useEffect(() => {
    const loc = searchParams.get('location');
    const pr = searchParams.get('priceRange');
    const sr = searchParams.get('sizeRange');
    const st = searchParams.get('status')?.toLowerCase();
    setSelectedStatus(st === 'sold' ? 'sold' : 'active');
    setSelectedLocation(resolveLocationParam(loc));
    if (pr !== null) setPriceRangeIdx(Number(pr) || 0);
    if (sr !== null) setPlotSizeIdx(Number(sr) || 0);
  }, [searchParams, resolveLocationParam]);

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

  const handleSelectLocation = (loc) => {
    setSelectedLocation(loc);
    const nextParams = new URLSearchParams(searchParams);
    if (loc === 'All Locations') {
      nextParams.delete('location');
    } else {
      nextParams.set('location', loc);
    }
    setSearchParams(nextParams);
  };

  const activeCount = useMemo(
    () => plotsData.filter((plot) => matchesSaleStatus(plot, 'active')).length,
    []
  );
  const soldCount = useMemo(
    () => plotsData.filter((plot) => matchesSaleStatus(plot, 'sold')).length,
    []
  );

  const filteredPlots = useMemo(() => {
    return plotsData
      .filter((plot) => {
        if (plot.category !== 'plot') return false;

        if (!matchesSaleStatus(plot, selectedStatus)) return false;

        if (searchQuery.trim()) {
          const query = searchQuery.toLowerCase();
          const matchesTitle = plot.title?.toLowerCase().includes(query);
          const matchesLoc = plot.location?.toLowerCase().includes(query);
          const matchesAddress = plot.address?.toLowerCase().includes(query);
          const matchesApproval = plot.approvalDetails?.toLowerCase().includes(query);
          if (!matchesTitle && !matchesLoc && !matchesAddress && !matchesApproval) return false;
        }

        if (!matchesLocation(plot.location, selectedLocation)) {
          return false;
        }

        const currentPriceRange = priceRangesList[priceRangeIdx] || priceRangesList[0];
        if (plot.priceNumeric < currentPriceRange.min || plot.priceNumeric > currentPriceRange.max) {
          return false;
        }

        const currentSizeRange = plotSizeRangesList[plotSizeIdx] || plotSizeRangesList[0];
        const numericArea = plot.plotArea || plot.area || 0;
        if (plotSizeIdx !== 0 && (numericArea < currentSizeRange.min || numericArea > currentSizeRange.max)) {
          return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-low') return a.priceNumeric - b.priceNumeric;
        if (sortBy === 'price-high') return b.priceNumeric - a.priceNumeric;
        if (sortBy === 'area-high') return (b.plotArea || b.area || 0) - (a.plotArea || a.area || 0);
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      });
  }, [selectedStatus, searchQuery, selectedLocation, priceRangeIdx, plotSizeIdx, sortBy]);

  const handleReset = () => {
    setSelectedStatus('active');
    setSearchQuery('');
    setSelectedLocation('All Locations');
    setPriceRangeIdx(0);
    setPlotSizeIdx(0);
    setSortBy('featured');
    setSearchParams({});
  };

  const isFiltered =
    selectedStatus !== 'active' ||
    searchQuery ||
    selectedLocation !== 'All Locations' ||
    priceRangeIdx !== 0 ||
    plotSizeIdx !== 0;

  const whatsappNumber = companyInfo.whatsapp.replace(/[^0-9]/g, '');
  const enquirySubject =
    selectedLocation !== 'All Locations'
      ? `Plot Enquiry - ${selectedLocation}`
      : 'Plot Enquiry';
  const whatsappMessage = encodeURIComponent(
    selectedLocation !== 'All Locations'
      ? `Hello SHANMUGA PROMOTERS team, I would like to enquire about upcoming plots in ${selectedLocation}.`
      : 'Hello SHANMUGA PROMOTERS team, I would like to enquire about available residential plots.'
  );

  return (
    <>
      <SEOHead
        title="Residential Plots & Land in Chennai"
        description="Browse residential plots and land listings from SHANMUGA PROMOTERS across Chennai. Filter by location, budget, and plot size."
      />

      <div className="pt-24 pb-20 bg-slate-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Header Banner */}
          <div className="mb-8 space-y-2">
            <span className="px-3 py-1 rounded-md text-xs font-bold uppercase tracking-widest bg-amber-100 text-amber-800 inline-block">
              SHANMUGA PROMOTERS • Plots
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Plots in <span className="text-amber-600">Chennai</span>
            </h1>
            <p className="text-sm text-slate-600 max-w-2xl">
              Explore plot and land properties from SHANMUGA PROMOTERS. Check plot size, approval details, pricing, and location before booking a site visit.
            </p>
          </div>

          {/* Plot Locations Cards */}
          <div className="mb-10">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
              <h2 className="text-xl font-extrabold text-slate-900">
                Available Plot Locations
              </h2>
              {selectedLocation !== 'All Locations' && (
                <button
                  type="button"
                  onClick={() => handleSelectLocation('All Locations')}
                  className="text-xs font-bold text-amber-700 hover:text-amber-800 cursor-pointer"
                >
                  Show All Locations
                </button>
              )}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {plotLocations.map((loc) => (
                <LocationCard
                  key={loc.slug}
                  location={loc}
                  category="plot"
                  listingCount={getListingCountForLocation(plotsData, loc.name)}
                  isSelected={normalizeLocation(selectedLocation) === normalizeLocation(loc.name)}
                  onSelect={handleSelectLocation}
                />
              ))}
            </div>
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
              <div className="relative flex-1">
                <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search plots by name, location, or approval..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 text-slate-900 transition-all"
                />
              </div>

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
                  <option value="featured">Featured Plots</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="area-high">Plot Size: Largest First</option>
                </select>
              </div>
            </div>

            {/* Bottom Row: Multi-Filter Selectors */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-100">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1 flex items-center space-x-1">
                  <MapPin className="w-3.5 h-3.5 text-amber-600" />
                  <span>Location</span>
                </label>
                <select
                  value={selectedLocation}
                  onChange={(e) => handleSelectLocation(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 font-medium text-slate-800"
                >
                  {locationsList.map((loc) => (
                    <option key={loc} value={loc}>{loc}</option>
                  ))}
                </select>
              </div>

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

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1 flex items-center space-x-1">
                  <Maximize2 className="w-3.5 h-3.5 text-amber-600" />
                  <span>Plot Size</span>
                </label>
                <select
                  value={plotSizeIdx}
                  onChange={(e) => setPlotSizeIdx(Number(e.target.value))}
                  className="w-full px-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 font-medium text-slate-800"
                >
                  {plotSizeRangesList.map((range, idx) => (
                    <option key={range.label} value={idx}>{range.label}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Active Filters Pill Bar & Results Count */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs">
              <div className="text-slate-600 font-medium">
                Showing <span className="font-extrabold text-slate-900">{filteredPlots.length}</span> {selectedStatus} {filteredPlots.length === 1 ? 'plot' : 'plots'} found
              </div>

              {isFiltered && (
                <button
                  onClick={handleReset}
                  className="flex items-center space-x-1 text-amber-700 font-bold hover:text-amber-800 bg-amber-50 px-3 py-1.5 rounded-lg border border-amber-200 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Clear All Filters</span>
                </button>
              )}
            </div>
          </div>

          {/* Plots Listing or Clean Empty State (No Fake Listings) */}
          {filteredPlots.length === 0 ? (
            <div className="bg-white rounded-3xl p-10 sm:p-14 text-center border border-slate-200/80 shadow-sm space-y-5 my-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-amber-50 text-amber-600">
                <MapPin className="w-8 h-8" />
              </div>
              <div className="space-y-2 max-w-xl mx-auto">
                <h2 className="text-2xl font-extrabold text-slate-900">
                  {selectedStatus === 'sold'
                    ? selectedLocation !== 'All Locations'
                      ? `No Sold Plots in ${selectedLocation}`
                      : 'No Sold Properties Found'
                    : selectedLocation !== 'All Locations'
                    ? `No Properties Found in ${selectedLocation}`
                    : 'No Properties Found'}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {selectedStatus === 'sold'
                    ? 'No sold plot listings found matching your current filters. Switch to Active to browse available plots.'
                    : 'Currently no properties available in this location. Contact us for upcoming properties.'}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                {selectedStatus === 'sold' && (
                  <button
                    type="button"
                    onClick={() => handleSelectStatus('active')}
                    className="px-6 py-3 rounded-xl font-bold text-sm text-white bg-slate-900 hover:bg-amber-600 shadow-md transition-colors cursor-pointer"
                  >
                    View Active Plots
                  </button>
                )}

                <button
                  onClick={() => onOpenEnquiry && onOpenEnquiry(enquirySubject)}
                  className="px-6 py-3 rounded-xl font-bold text-sm text-white bg-amber-600 hover:bg-amber-700 shadow-md shadow-amber-600/20 transition-colors cursor-pointer"
                >
                  Contact Us / Enquire
                </button>

                <a
                  href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl font-bold text-sm text-white bg-emerald-600 hover:bg-emerald-700 shadow-md shadow-emerald-600/20 transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>WhatsApp Us</span>
                </a>

                <a
                  href={`tel:${companyInfo.phone}`}
                  className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl font-bold text-sm text-slate-800 bg-slate-100 hover:bg-slate-200 transition-colors"
                >
                  <Phone className="w-4 h-4 text-amber-600" />
                  <span>{companyInfo.phone}</span>
                </a>
              </div>

              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-center gap-6">
                {isFiltered && (
                  <button
                    onClick={handleReset}
                    className="inline-flex items-center space-x-1.5 text-xs font-bold text-slate-700 hover:text-amber-700 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Clear Filters</span>
                  </button>
                )}
                <Link
                  to="/apartments"
                  className="inline-flex items-center space-x-1.5 text-xs font-bold text-amber-700 hover:text-amber-800"
                >
                  <span>Browse Available Apartments</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ) : (
            <PropertyGrid
              properties={filteredPlots}
              onQuickEnquire={onOpenEnquiry}
              onResetFilters={handleReset}
              emptyTitle="No Matching Plots Found"
              emptyMessage="Currently no properties available in this location. Contact us for upcoming properties."
            />
          )}

        </div>
      </div>
    </>
  );
}
