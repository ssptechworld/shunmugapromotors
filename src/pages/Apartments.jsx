import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, RotateCcw, Building, MapPin, IndianRupee, BedDouble, MessageSquare, Phone } from 'lucide-react';
import {
  apartmentsData,
  apartmentLocations,
  priceRangesList,
  getLocationsForCategory,
  getApartmentTypes,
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

export default function Apartments({ onOpenEnquiry }) {
  const [searchParams, setSearchParams] = useSearchParams();

  const locationsList = useMemo(
    () => getLocationsForCategory(apartmentsData, apartmentLocations),
    []
  );
  const apartmentTypesList = useMemo(() => getApartmentTypes(), []);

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
  const [selectedType, setSelectedType] = useState(
    searchParams.get('propertyType') || searchParams.get('type') || 'All Types'
  );
  const [priceRangeIdx, setPriceRangeIdx] = useState(Number(searchParams.get('priceRange')) || 0);
  const [selectedBedrooms, setSelectedBedrooms] = useState(searchParams.get('bhk') || 'Any');
  const [sortBy, setSortBy] = useState('featured');

  useEffect(() => {
    const loc = searchParams.get('location');
    const type = searchParams.get('propertyType') || searchParams.get('type');
    const pr = searchParams.get('priceRange');
    const bhk = searchParams.get('bhk');
    const st = searchParams.get('status')?.toLowerCase();
    setSelectedStatus(st === 'sold' ? 'sold' : 'active');
    setSelectedLocation(resolveLocationParam(loc));
    if (type !== null) setSelectedType(type);
    if (pr !== null) setPriceRangeIdx(Number(pr) || 0);
    if (bhk !== null) setSelectedBedrooms(bhk);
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
    () => apartmentsData.filter((property) => matchesSaleStatus(property, 'active')).length,
    []
  );
  const soldCount = useMemo(
    () => apartmentsData.filter((property) => matchesSaleStatus(property, 'sold')).length,
    []
  );

  const filteredApartments = useMemo(() => {
    return apartmentsData
      .filter((property) => {
        if (property.category !== 'apartment') return false;

        if (!matchesSaleStatus(property, selectedStatus)) return false;

        if (searchQuery.trim()) {
          const query = searchQuery.toLowerCase();
          const matchesTitle = property.title.toLowerCase().includes(query);
          const matchesLoc = property.location.toLowerCase().includes(query);
          const matchesAddress = property.address.toLowerCase().includes(query);
          if (!matchesTitle && !matchesLoc && !matchesAddress) return false;
        }

        if (!matchesLocation(property.location, selectedLocation)) {
          return false;
        }

        if (selectedType !== 'All Types' && property.propertyType !== selectedType) {
          return false;
        }

        const currentPriceRange = priceRangesList[priceRangeIdx] || priceRangesList[0];
        if (property.priceNumeric < currentPriceRange.min || property.priceNumeric > currentPriceRange.max) {
          return false;
        }

        if (selectedBedrooms !== 'Any') {
          const requiredBhk = parseInt(selectedBedrooms, 10);
          if (property.bedrooms !== requiredBhk) return false;
        }

        return true;
      })
      .sort((a, b) => {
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

  const whatsappNumber = companyInfo.whatsapp.replace(/[^0-9]/g, '');
  const enquirySubject =
    selectedLocation !== 'All Locations'
      ? `Apartment Enquiry - ${selectedLocation}`
      : 'Apartment Enquiry';
  const whatsappMessage = encodeURIComponent(
    selectedLocation !== 'All Locations'
      ? `Hello SHUNMUGA PROMOTERS team, I would like to enquire about upcoming apartments in ${selectedLocation}.`
      : 'Hello SHUNMUGA PROMOTERS team, I would like to enquire about available apartments.'
  );

  return (
    <>
      <SEOHead
        title="Apartments & Flats in Chennai"
        description="Browse available 2 BHK, 3 BHK, and 4 BHK luxury apartments from SHUNMUGA PROMOTERS across Anna Nagar, Velachery, OMR, and prime locations in Chennai."
      />

      <div className="pt-24 pb-20 bg-slate-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Header Banner */}
          <div className="mb-8 space-y-2">
            <span className="px-3 py-1 rounded-md text-xs font-bold uppercase tracking-widest bg-amber-100 text-amber-800 inline-block">
              SHUNMUGA PROMOTERS • Apartments
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Apartments in <span className="text-amber-600">Chennai</span>
            </h1>
            <p className="text-sm text-slate-600 max-w-2xl">
              Filter through our apartment and flat listings. Find your preferred location, budget, BHK configuration, and built-up area.
            </p>
          </div>

          {/* Apartment Locations Cards */}
          <div className="mb-10">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
              <h2 className="text-xl font-extrabold text-slate-900">
                Available Apartment Locations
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
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {apartmentLocations.map((loc) => (
                <LocationCard
                  key={loc.slug}
                  location={loc}
                  category="apartment"
                  listingCount={getListingCountForLocation(apartmentsData, loc.name)}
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
                  placeholder="Search apartments by project name, address or landmark..."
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
                  <option value="featured">Featured Apartments</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="area-high">Area: Largest First</option>
                </select>
              </div>
            </div>

            {/* Bottom Row: Multi-Filter Selectors */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-slate-100">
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
                  <Building className="w-3.5 h-3.5 text-amber-600" />
                  <span>Apartment Type</span>
                </label>
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 font-medium text-slate-800"
                >
                  {apartmentTypesList.map((type) => (
                    <option key={type} value={type}>{type}</option>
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
                Showing <span className="font-extrabold text-slate-900">{filteredApartments.length}</span> {selectedStatus} {filteredApartments.length === 1 ? 'apartment' : 'apartments'} found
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

          {filteredApartments.length === 0 ? (
            <div className="bg-white rounded-3xl p-10 sm:p-14 text-center border border-slate-200/80 shadow-sm space-y-5 my-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-amber-50 text-amber-600">
                <MapPin className="w-8 h-8" />
              </div>
              <div className="space-y-2 max-w-xl mx-auto">
                <h2 className="text-2xl font-extrabold text-slate-900">
                  {selectedStatus === 'sold'
                    ? selectedLocation !== 'All Locations'
                      ? `No Sold Apartments in ${selectedLocation}`
                      : 'No Sold Properties Found'
                    : selectedLocation !== 'All Locations'
                    ? `No Properties Found in ${selectedLocation}`
                    : 'No Properties Found'}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {selectedStatus === 'sold'
                    ? 'No sold apartment listings found matching your current filters. Switch to Active to browse available apartments.'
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
                    View Active Apartments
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

              {isFiltered && (
                <div className="pt-4 border-t border-slate-100">
                  <button
                    onClick={handleReset}
                    className="inline-flex items-center space-x-1.5 text-xs font-bold text-amber-700 hover:text-amber-800 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>View All Apartments ({apartmentsData.length})</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <PropertyGrid
              properties={filteredApartments}
              onQuickEnquire={onOpenEnquiry}
              onResetFilters={handleReset}
              emptyTitle="No Apartments Found"
              emptyMessage="Currently no properties available in this location. Contact us for upcoming properties."
            />
          )}

        </div>
      </div>
    </>
  );
}
