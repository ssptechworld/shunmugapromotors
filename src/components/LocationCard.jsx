import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ArrowRight } from 'lucide-react';

export default function LocationCard({
  location,
  category = 'apartment',
  listingCount = 0,
  isSelected = false,
  onSelect
}) {
  const isPlot = category === 'plot';
  const targetPath = `${isPlot ? '/plots' : '/apartments'}?location=${encodeURIComponent(location.name)}`;
  const actionLabel = isPlot ? 'View Plots' : 'View Apartments';
  const categoryLabel = isPlot ? 'Plots' : 'Apartments';
  const countText =
    listingCount > 0
      ? `${listingCount} ${listingCount === 1 ? 'Listing' : 'Listings'} Available`
      : 'No Active Listings';

  const cardBody = (
    <div
      className={`group bg-white rounded-3xl overflow-hidden border shadow-md hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col h-full text-left ${
        isSelected
          ? 'border-amber-500 ring-2 ring-amber-500/30'
          : 'border-slate-200/80'
      }`}
    >
      {/* Image */}
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
        <img
          src={location.image}
          alt={`${location.name} - ${categoryLabel}`}
          className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/15 to-black/20 pointer-events-none" />

        <div className="absolute top-4 left-4 z-10 flex items-center space-x-2">
          <span className="px-3 py-1 text-xs font-extrabold uppercase tracking-wider rounded-full shadow-md backdrop-blur-md bg-amber-600/90 text-white">
            {categoryLabel}
          </span>
        </div>

        <div className="absolute bottom-3 left-4 right-4 z-10 flex items-center justify-between gap-2">
          <span className="inline-flex items-center space-x-1.5 text-xs font-semibold text-white/95 drop-shadow">
            <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span className="truncate">{countText}</span>
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow justify-between gap-4">
        <div className="space-y-1.5">
          <h3 className="text-lg font-bold text-slate-900 group-hover:text-amber-600 transition-colors leading-snug">
            {location.name}
          </h3>
          <p className="text-xs text-slate-500">
            {listingCount > 0
              ? `Explore available ${categoryLabel.toLowerCase()} in ${location.name}.`
              : `Enquire for upcoming ${categoryLabel.toLowerCase()} in ${location.name}.`}
          </p>
        </div>

        <div className="pt-1">
          {onSelect ? (
            <span
              className={`w-full flex items-center justify-center space-x-2 py-2.5 px-4 rounded-xl text-xs font-bold transition-all duration-300 ${
                isSelected
                  ? 'bg-amber-600 text-white shadow-md shadow-amber-600/30'
                  : 'text-white bg-slate-900 group-hover:bg-amber-600 shadow-md group-hover:shadow-amber-600/30'
              }`}
            >
              <span>{isSelected ? 'Selected Location' : actionLabel}</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </span>
          ) : (
            <Link
              to={targetPath}
              className="w-full flex items-center justify-center space-x-2 py-2.5 px-4 rounded-xl text-xs font-bold text-white bg-slate-900 group-hover:bg-amber-600 shadow-md group-hover:shadow-amber-600/30 transition-all duration-300"
            >
              <span>{actionLabel}</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );

  if (onSelect) {
    return (
      <button
        type="button"
        onClick={() => onSelect(location.name)}
        className="w-full h-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded-3xl"
      >
        {cardBody}
      </button>
    );
  }

  return cardBody;
}
