import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, BedDouble, Bath, Maximize2, Compass, Hash, ArrowRight, ShieldCheck } from 'lucide-react';
import { getPropertySaleStatus } from '../data/properties';

export default function PropertyCard({ property, onQuickEnquire }) {
  const {
    id,
    category = 'apartment',
    title,
    priceDisplay,
    location,
    flatNo,
    plotNo,
    facing,
    bedrooms,
    bathrooms,
    area,
    plotArea,
    approvalDetails,
    description,
    propertyType,
    possessionStatus,
    reraId,
    heroImage
  } = property;

  const isPlot = category === 'plot';
  const isSold = getPropertySaleStatus(property) === 'sold';
  const badgeLabel = isSold ? 'Sold' : possessionStatus;
  const unitBadge = isPlot ? (plotNo || propertyType) : flatNo;
  const detailPath = isPlot ? `/plots/${id}` : `/apartments/${id}`;
  const displayArea = isPlot ? (plotArea || area) : area;
  const displayApproval = approvalDetails || reraId;

  return (
    <div className="group bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-md hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col h-full">
      {/* Image Container with Zoom & Badges */}
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
        <img
          src={heroImage}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
          loading="lazy"
        />
        
        {/* Dark Gradient Overlay for Badges */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-black/20 pointer-events-none" />

        {/* Status Badge */}
        <div className="absolute top-4 left-4 z-10 flex items-center space-x-2">
          <span className={`px-3 py-1 text-xs font-extrabold uppercase tracking-wider rounded-full shadow-md backdrop-blur-md ${
            isSold
              ? 'bg-rose-600/90 text-white'
              : possessionStatus === 'Ready to Move'
              ? 'bg-emerald-600/90 text-white'
              : possessionStatus === 'New Launch'
              ? 'bg-purple-600/90 text-white'
              : 'bg-amber-600/90 text-white'
          }`}>
            {badgeLabel}
          </span>
          <span className="px-2.5 py-1 text-xs font-semibold bg-slate-900/80 text-white rounded-full backdrop-blur-md">
            {propertyType}
          </span>
        </div>

        {/* Unit / Plot Number Badge */}
        {unitBadge && (
          <div className="absolute top-4 right-4 z-10 flex items-center space-x-1 px-2.5 py-1 bg-white/90 backdrop-blur-md rounded-lg shadow-sm text-xs font-bold text-slate-800">
            <Hash className="w-3.5 h-3.5 text-amber-600" />
            <span>{unitBadge}</span>
          </div>
        )}

        {/* Price Tag Overlay at Bottom Left */}
        <div className="absolute bottom-3 left-4 z-10">
          <span className="text-xl font-extrabold text-white drop-shadow-md tracking-tight">
            {priceDisplay}
          </span>
        </div>
      </div>

      {/* Card Content Body */}
      <div className="p-6 flex flex-col flex-grow justify-between">
        
        <div>
          {/* Location Line */}
          <div className="flex items-center space-x-1.5 text-slate-500 text-xs font-semibold mb-1.5">
            <MapPin className="w-3.5 h-3.5 text-amber-600 shrink-0" />
            <span>{location}, Chennai</span>
          </div>

          {/* Title */}
          <h3 className="text-lg font-bold text-slate-900 group-hover:text-amber-600 transition-colors line-clamp-1 mb-3">
            {title}
          </h3>

          {/* Key Specs Grid */}
          {isPlot ? (
            <div className="space-y-3 mb-4">
              <div className="grid grid-cols-3 gap-2 py-3 px-2 bg-slate-50 rounded-2xl border border-slate-100 text-center">
                <div className="flex flex-col items-center">
                  <div className="flex items-center space-x-1 text-slate-500 text-[11px]">
                    <Maximize2 className="w-3.5 h-3.5 text-amber-600" />
                    <span>Plot Area</span>
                  </div>
                  <span className="text-xs font-bold text-slate-900 mt-0.5">{displayArea ? `${displayArea} sq.ft` : 'On Request'}</span>
                </div>

                <div className="flex flex-col items-center border-l border-slate-200/80">
                  <div className="flex items-center space-x-1 text-slate-500 text-[11px]">
                    <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
                    <span>Approval</span>
                  </div>
                  <span className="text-xs font-bold text-slate-900 mt-0.5 line-clamp-1 px-1">{displayApproval || 'Verified'}</span>
                </div>

                <div className="flex flex-col items-center border-l border-slate-200/80">
                  <div className="flex items-center space-x-1 text-slate-500 text-[11px]">
                    <Compass className="w-3.5 h-3.5 text-amber-600" />
                    <span>Facing</span>
                  </div>
                  <span className="text-xs font-bold text-slate-900 mt-0.5">{facing || 'N/A'}</span>
                </div>
              </div>
              {description && (
                <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">{description}</p>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-4 gap-2 py-3 px-2 bg-slate-50 rounded-2xl border border-slate-100 mb-4 text-center">
              <div className="flex flex-col items-center">
                <div className="flex items-center space-x-1 text-slate-500 text-[11px]">
                  <BedDouble className="w-3.5 h-3.5 text-amber-600" />
                  <span>BHK</span>
                </div>
                <span className="text-xs font-bold text-slate-900 mt-0.5">{bedrooms}</span>
              </div>

              <div className="flex flex-col items-center border-l border-slate-200/80">
                <div className="flex items-center space-x-1 text-slate-500 text-[11px]">
                  <Bath className="w-3.5 h-3.5 text-amber-600" />
                  <span>Baths</span>
                </div>
                <span className="text-xs font-bold text-slate-900 mt-0.5">{bathrooms}</span>
              </div>

              <div className="flex flex-col items-center border-l border-slate-200/80">
                <div className="flex items-center space-x-1 text-slate-500 text-[11px]">
                  <Maximize2 className="w-3.5 h-3.5 text-amber-600" />
                  <span>Area</span>
                </div>
                <span className="text-xs font-bold text-slate-900 mt-0.5">{area} sq.ft</span>
              </div>

              <div className="flex flex-col items-center border-l border-slate-200/80">
                <div className="flex items-center space-x-1 text-slate-500 text-[11px]">
                  <Compass className="w-3.5 h-3.5 text-amber-600" />
                  <span>Facing</span>
                </div>
                <span className="text-xs font-bold text-slate-900 mt-0.5">{facing}</span>
              </div>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 pt-2">
          {onQuickEnquire && (
            <button
              onClick={() => onQuickEnquire(title)}
              className="py-2.5 px-3 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-amber-50 hover:text-amber-700 transition-colors"
            >
              Enquire
            </button>
          )}

          <Link
            to={detailPath}
            className="flex-1 flex items-center justify-center space-x-2 py-2.5 px-4 rounded-xl text-xs font-bold text-white bg-slate-900 group-hover:bg-amber-600 shadow-md group-hover:shadow-amber-600/30 transition-all duration-300"
          >
            <span>View Details</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

      </div>
    </div>
  );
}
