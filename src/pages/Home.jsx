import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, CheckCircle2, Sparkles, Building2, MapPin } from 'lucide-react';
import {
  propertiesData,
  apartmentsData,
  plotsData,
  plotLocations,
  apartmentLocations,
  getListingCountForLocation
} from '../data/properties';
import SearchBar from '../components/SearchBar';
import PropertyCard from '../components/PropertyCard';
import LocationCard from '../components/LocationCard';
import WhyChooseUs from '../components/WhyChooseUs';
import StatsSection from '../components/StatsSection';
import CTASection from '../components/CTASection';
import SEOHead from '../components/SEOHead';

export default function Home({ onOpenEnquiry }) {
  const navigate = useNavigate();
  const featuredProperties = propertiesData.filter((p) => p.featured).slice(0, 6);

  const handleSearchSubmit = (filters) => {
    const params = new URLSearchParams();
    if (filters.location && filters.location !== 'All Locations') {
      params.append('location', filters.location);
    }
    if (filters.propertyType && filters.propertyType !== 'All Types') {
      params.append('propertyType', filters.propertyType);
    }
    if (filters.priceRangeIndex) {
      params.append('priceRange', filters.priceRangeIndex);
    }
    navigate(`/properties?${params.toString()}`);
  };

  return (
    <>
      <SEOHead
        title="Find Your Perfect Home in Chennai"
        description="SHANMUGA PROMOTERS offers ultra-luxury and affordable 2 BHK, 3 BHK & 4 BHK apartments and residential plots in Anna Nagar, Velachery, OMR, and T. Nagar Chennai."
      />

      {/* Hero Section */}
      <section className="relative pt-24 pb-20 lg:pt-32 lg:pb-32 overflow-hidden bg-slate-900 text-white">
        {/* Hero Background Image with Dark Vignette Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30 transform scale-105 transition-transform duration-10000"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=2000&q=80')` }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/80 to-slate-950/40 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-6">
            
            {/* Top Pill Badge */}
            <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-widest backdrop-blur-md">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Premium Flats & Apartments in Chennai</span>
            </div>

            {/* Hero Heading */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-none text-white">
              Find Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500">
                Perfect Home
              </span>
            </h1>

            {/* Supporting Text */}
            <p className="text-lg sm:text-xl text-slate-300 font-normal leading-relaxed max-w-2xl">
              Discover premium plots and apartments in Chennai, Tiruchendur, and surrounding areas. Explore residential plots and thoughtfully designed apartments in prime locations, offering the perfect opportunity for comfortable living and smart investment.
            </p>

            {/* Hero CTA Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Link
                to="/properties"
                className="px-8 py-4 rounded-xl font-extrabold text-base text-slate-950 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 shadow-xl shadow-amber-500/20 hover:scale-105 active:scale-95 transition-all flex items-center justify-center space-x-2"
              >
                <span>Explore Properties</span>
                <ArrowRight className="w-5 h-5" />
              </Link>

              <Link
                to="/contact"
                className="px-8 py-4 rounded-xl font-bold text-base text-white bg-slate-800/90 hover:bg-slate-800 border border-slate-700/80 hover:border-amber-500/50 backdrop-blur-md transition-all flex items-center justify-center"
              >
                <span>Contact Us</span>
              </Link>
            </div>

            {/* Key Trust Signals */}
            <div className="pt-6 flex flex-wrap items-center gap-6 text-xs text-slate-300 border-t border-slate-800/80">
              <span className="flex items-center space-x-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
                <span>100% CMDA & RERA Approved</span>
              </span>
              <span className="flex items-center space-x-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
                <span>Clear Land Titles</span>
              </span>
              <span className="flex items-center space-x-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
                <span>0% Commission from Builder</span>
              </span>
            </div>

          </div>

          {/* Floating Search Filter Bar */}
          <div className="mt-12 sm:mt-16">
            <SearchBar onSearch={handleSearchSubmit} />
          </div>

        </div>
      </section>

      {/* SECTION A: Explore Plots */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="px-3 py-1 rounded-md text-xs font-bold uppercase tracking-widest bg-amber-100 text-amber-800 inline-block mb-2">
                Explore Plots
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Explore Plots in <span className="text-amber-600">Prime Locations</span>
              </h2>
            </div>

            <Link
              to="/plots"
              className="inline-flex items-center space-x-2 text-sm font-bold text-amber-700 hover:text-amber-800 transition-colors group"
            >
              <span>View All Plots</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plotLocations.map((loc) => (
              <LocationCard
                key={loc.slug}
                location={loc}
                category="plot"
                listingCount={getListingCountForLocation(plotsData, loc.name)}
              />
            ))}
          </div>

        </div>
      </section>

      {/* SECTION B: Explore Apartments */}
      <section className="py-20 bg-white border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="px-3 py-1 rounded-md text-xs font-bold uppercase tracking-widest bg-amber-100 text-amber-800 inline-block mb-2">
                Explore Apartments
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Explore Apartments in <span className="text-amber-600">Chennai</span>
              </h2>
            </div>

            <Link
              to="/apartments"
              className="inline-flex items-center space-x-2 text-sm font-bold text-amber-700 hover:text-amber-800 transition-colors group"
            >
              <span>View All Apartments ({apartmentsData.length})</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {apartmentLocations.map((loc) => (
              <LocationCard
                key={loc.slug}
                location={loc}
                category="apartment"
                listingCount={getListingCountForLocation(apartmentsData, loc.name)}
              />
            ))}
          </div>

        </div>
      </section>

      {/* Featured Properties Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="px-3 py-1 rounded-md text-xs font-bold uppercase tracking-widest bg-amber-100 text-amber-800 inline-block mb-2">
                Handpicked Signature Projects
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Featured <span className="text-amber-600">Properties</span>
              </h2>
            </div>

            <Link
              to="/properties"
              className="inline-flex items-center space-x-2 text-sm font-bold text-amber-700 hover:text-amber-800 transition-colors group"
            >
              <span>View All Properties ({propertiesData.length})</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                onQuickEnquire={onOpenEnquiry}
              />
            ))}
          </div>

        </div>
      </section>

      {/* Why Choose Us Section */}
      <WhyChooseUs />

      {/* Statistics Section */}
      <StatsSection />

      {/* Call to Action Banner */}
      <CTASection onOpenEnquiry={onOpenEnquiry} />
    </>
  );
}
