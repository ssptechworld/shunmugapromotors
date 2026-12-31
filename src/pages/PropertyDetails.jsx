import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  MapPin, BedDouble, Bath, Maximize2, Compass, Hash, Layers, ShieldCheck, 
  Phone, MessageSquare, Send, CheckCircle2, ChevronRight, Share2, ArrowLeft,
  Building, Calendar, Check, Landmark, Compass as NavigationIcon
} from 'lucide-react';
import { propertiesData } from '../data/properties';
import { companyInfo } from '../data/company';
import PropertyGallery from '../components/PropertyGallery';
import PropertyCard from '../components/PropertyCard';
import SEOHead from '../components/SEOHead';

export default function PropertyDetails({ onOpenEnquiry, expectedCategory }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const property = propertiesData.find(
    (p) => p.id === id && (!expectedCategory || p.category === expectedCategory)
  );

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [inquiryForm, setInquiryForm] = useState({ name: '', phone: '', email: '', message: '' });

  if (!property) {
    const fallbackPath =
      expectedCategory === 'plot'
        ? '/plots'
        : expectedCategory === 'apartment'
        ? '/apartments'
        : '/properties';
    const fallbackLabel =
      expectedCategory === 'plot'
        ? 'Back to Plots'
        : expectedCategory === 'apartment'
        ? 'Back to Apartments'
        : 'Back to Properties';
    const notFoundTitle =
      expectedCategory === 'plot'
        ? 'Plot Not Found'
        : expectedCategory === 'apartment'
        ? 'Apartment Not Found'
        : 'Property Not Found';

    return (
      <div className="pt-32 pb-20 max-w-xl mx-auto px-4 text-center space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">{notFoundTitle}</h2>
        <p className="text-slate-600">The requested SHANMUGA PROMOTERS listing could not be found or has been updated.</p>
        <Link to={fallbackPath} className="inline-block px-6 py-2.5 bg-amber-600 text-white font-bold rounded-xl">
          {fallbackLabel}
        </Link>
      </div>
    );
  }

  const {
    category = 'apartment',
    title,
    tagline,
    flatNo,
    plotNo,
    priceDisplay,
    price,
    location,
    address,
    facing,
    bedrooms,
    bathrooms,
    area,
    plotArea,
    dimensions,
    approvalDetails,
    floor,
    propertyType,
    possessionStatus,
    reraId,
    images,
    description,
    amenities = [],
    keyHighlights = [],
    nearbyLandmarks = [],
    specs
  } = property;

  const isPlot = category === 'plot';
  const unitLabel = isPlot ? 'Plot No' : 'Flat No';
  const unitNumber = isPlot ? (plotNo || propertyType) : flatNo;
  const displayArea = isPlot ? (plotArea || area) : area;
  const displayApproval = approvalDetails || reraId;
  const parentPath = isPlot ? '/plots' : '/apartments';
  const parentLabel = isPlot ? 'Plots' : 'Apartments';

  const relatedProperties = propertiesData
    .filter(
      (p) =>
        p.id !== id &&
        p.category === category &&
        (p.location === location || (!isPlot && p.bedrooms === bedrooms))
    )
    .slice(0, 3);

  const handleInlineFormSubmit = (e) => {
    e.preventDefault();
    if (!inquiryForm.name || !inquiryForm.phone) return;
    setFormSubmitted(true);
  };

  const whatsappNumber = companyInfo.whatsapp.replace(/[^0-9]/g, '');
  const whatsappMessage = encodeURIComponent(
    `Hello SHANMUGA PROMOTERS team, I am interested in inquiring about ${title} (${unitLabel}: ${unitNumber}, Location: ${location}, Price: ${priceDisplay}). Please send more details.`
  );

  return (
    <>
      <SEOHead
        title={isPlot ? `${title} - Plot in ${location}` : `${title} - ${bedrooms} BHK Flat in ${location}`}
        description={
          isPlot
            ? `${title}: ${tagline || description}. Plot for sale in ${location}, Chennai. Price: ${priceDisplay}.`
            : `${title}: ${tagline}. Premium ${bedrooms} BHK flat for sale in ${location}, Chennai. Price: ${priceDisplay}.`
        }
      />

      <div className="pt-24 pb-20 bg-slate-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Breadcrumbs Navigation */}
          <div className="flex items-center space-x-2 text-xs text-slate-500 font-semibold mb-6">
            <Link to="/" className="hover:text-amber-600">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link to={parentPath} className="hover:text-amber-600">{parentLabel}</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-slate-900 font-bold truncate max-w-xs">{title}</span>
          </div>

          {/* Header Info Banner */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 bg-amber-600 text-white text-xs font-extrabold uppercase rounded-full">
                  {possessionStatus}
                </span>
                <span className="px-3 py-1 bg-slate-900 text-white text-xs font-semibold rounded-full">
                  {propertyType}
                </span>
                {unitNumber && (
                  <span className="px-3 py-1 bg-slate-200 text-slate-800 text-xs font-bold rounded-full flex items-center space-x-1">
                    <Hash className="w-3 h-3 text-amber-600" />
                    <span>{unitLabel}: {unitNumber}</span>
                  </span>
                )}
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                {title}
              </h1>

              <p className="text-slate-600 text-sm font-medium flex items-center space-x-1.5">
                <MapPin className="w-4 h-4 text-amber-600 shrink-0" />
                <span>{address}</span>
              </p>
            </div>

            {/* Price Box */}
            <div className="bg-white p-4 sm:px-6 rounded-2xl border border-slate-200/80 shadow-md shrink-0 flex flex-col items-start md:items-end">
              <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Starting Price</span>
              <span className="text-3xl font-extrabold text-amber-600 tracking-tight">{priceDisplay}</span>
              {displayApproval && (
                <span className="text-[11px] text-slate-400 font-medium">
                  {isPlot ? `Approval: ${displayApproval}` : `CMDA / RERA: ${displayApproval}`}
                </span>
              )}
            </div>
          </div>

          {/* Main Grid Content: Left Gallery & Details, Right Sticky Contact Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            
            {/* Left Column (2 Cols wide on Desktop) */}
            <div className="lg:col-span-2 space-y-10">
              
              {/* Image Gallery Component */}
              <PropertyGallery images={images} title={title} />

              {/* Key Quick Attributes Bar */}
              {isPlot ? (
                <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
                  <div className="space-y-1">
                    <div className="flex items-center justify-center text-amber-600">
                      <Maximize2 className="w-6 h-6" />
                    </div>
                    <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">Plot Area</div>
                    <div className="text-base font-extrabold text-slate-900">{displayArea ? `${displayArea} sq.ft` : 'On Request'}</div>
                  </div>

                  <div className="space-y-1 border-l border-slate-100">
                    <div className="flex items-center justify-center text-amber-600">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">Approval</div>
                    <div className="text-base font-extrabold text-slate-900">{displayApproval || 'Verified'}</div>
                  </div>

                  <div className="space-y-1 border-l border-slate-100">
                    <div className="flex items-center justify-center text-amber-600">
                      <Compass className="w-6 h-6" />
                    </div>
                    <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">Facing</div>
                    <div className="text-base font-extrabold text-slate-900">{facing || 'N/A'}</div>
                  </div>

                  <div className="space-y-1 border-l border-slate-100">
                    <div className="flex items-center justify-center text-amber-600">
                      <Layers className="w-6 h-6" />
                    </div>
                    <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">Dimensions</div>
                    <div className="text-base font-extrabold text-slate-900">{dimensions || 'On Request'}</div>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
                  <div className="space-y-1">
                    <div className="flex items-center justify-center text-amber-600">
                      <BedDouble className="w-6 h-6" />
                    </div>
                    <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">Bedrooms</div>
                    <div className="text-base font-extrabold text-slate-900">{bedrooms} BHK</div>
                  </div>

                  <div className="space-y-1 border-l border-slate-100">
                    <div className="flex items-center justify-center text-amber-600">
                      <Bath className="w-6 h-6" />
                    </div>
                    <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">Bathrooms</div>
                    <div className="text-base font-extrabold text-slate-900">{bathrooms} Baths</div>
                  </div>

                  <div className="space-y-1 border-l border-slate-100">
                    <div className="flex items-center justify-center text-amber-600">
                      <Maximize2 className="w-6 h-6" />
                    </div>
                    <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">Built-up Area</div>
                    <div className="text-base font-extrabold text-slate-900">{area} sq.ft</div>
                  </div>

                  <div className="space-y-1 border-l border-slate-100">
                    <div className="flex items-center justify-center text-amber-600">
                      <Compass className="w-6 h-6" />
                    </div>
                    <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">Facing</div>
                    <div className="text-base font-extrabold text-slate-900">{facing}</div>
                  </div>
                </div>
              )}

              {/* Property Overview & Tagline */}
              <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 border-b border-slate-100 pb-4">
                  Property Overview
                </h2>
                
                {tagline && (
                  <p className="text-base font-semibold text-amber-900 bg-amber-50 p-4 rounded-2xl border border-amber-200/60">
                    "{tagline}"
                  </p>
                )}

                <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-line">
                  {description}
                </p>

                {/* Additional Spec Table */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100 text-xs">
                  <div className="flex justify-between py-2 border-b border-slate-100">
                    <span className="text-slate-500 font-medium">{isPlot ? 'Plot Number:' : 'Flat Unit Number:'}</span>
                    <span className="font-bold text-slate-900">{unitNumber || 'On Request'}</span>
                  </div>
                  {isPlot ? (
                    <div className="flex justify-between py-2 border-b border-slate-100">
                      <span className="text-slate-500 font-medium">Plot Dimensions:</span>
                      <span className="font-bold text-slate-900">{dimensions || 'On Request'}</span>
                    </div>
                  ) : (
                    <div className="flex justify-between py-2 border-b border-slate-100">
                      <span className="text-slate-500 font-medium">Floor Position:</span>
                      <span className="font-bold text-slate-900">{floor}</span>
                    </div>
                  )}
                  <div className="flex justify-between py-2 border-b border-slate-100">
                    <span className="text-slate-500 font-medium">Property Type:</span>
                    <span className="font-bold text-slate-900">{propertyType}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-slate-100">
                    <span className="text-slate-500 font-medium">Possession Status:</span>
                    <span className="font-bold text-slate-900">{possessionStatus}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-slate-100">
                    <span className="text-slate-500 font-medium">City Location:</span>
                    <span className="font-bold text-slate-900">{location}, Chennai</span>
                  </div>
                  {displayApproval && (
                    <div className="flex justify-between py-2 border-b border-slate-100">
                      <span className="text-slate-500 font-medium">{isPlot ? 'Approval Details:' : 'RERA Registration:'}</span>
                      <span className="font-bold text-emerald-600">{displayApproval}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Key Highlights */}
              {keyHighlights.length > 0 && (
                <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm space-y-4">
                  <h3 className="text-xl font-bold text-slate-900">Project Highlights</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {keyHighlights.map((item, idx) => (
                      <div key={idx} className="flex items-start space-x-3 p-3 bg-slate-50 rounded-xl">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span className="text-xs font-semibold text-slate-800">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Amenities Grid */}
              {amenities.length > 0 && (
                <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm space-y-6">
                  <h3 className="text-2xl font-bold text-slate-900 border-b border-slate-100 pb-4">
                    Modern Amenities
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {amenities.map((amenity, idx) => (
                      <div key={idx} className="flex items-center space-x-3 p-3.5 rounded-2xl bg-amber-50/50 border border-amber-100">
                        <div className="w-8 h-8 rounded-xl bg-amber-600 text-white flex items-center justify-center shrink-0">
                          <CheckCircle2 className="w-4 h-4" />
                        </div>
                        <span className="text-xs font-bold text-slate-800">{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Nearby Landmarks & Map Section */}
              <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm space-y-6">
                <h3 className="text-2xl font-bold text-slate-900 border-b border-slate-100 pb-4 flex items-center justify-between">
                  <span>Location & Landmarks</span>
                  <NavigationIcon className="w-5 h-5 text-amber-600" />
                </h3>

                {nearbyLandmarks.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {nearbyLandmarks.map((lm, idx) => (
                      <div key={idx} className="flex items-center justify-between p-3.5 bg-slate-50 rounded-xl border border-slate-100">
                        <div className="flex items-center space-x-2">
                          <Landmark className="w-4 h-4 text-amber-600" />
                          <span className="text-xs font-bold text-slate-800">{lm.name}</span>
                        </div>
                        <span className="text-xs font-semibold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-md">
                          {lm.distance}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Map Placeholder Visual */}
                <div className="relative aspect-[16/8] rounded-2xl overflow-hidden bg-slate-200 border border-slate-300 flex items-center justify-center">
                  <iframe
                    title="Location Map"
                    className="w-full h-full border-0 filter grayscale contrast-125"
                    src={`https://maps.google.com/maps?q=${encodeURIComponent(address)}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                    loading="lazy"
                  ></iframe>
                </div>
              </div>

              {/* Architectural Specifications */}
              {specs && (
                <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm space-y-4">
                  <h3 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-3">
                    Construction Specifications
                  </h3>
                  <div className="space-y-3 text-xs text-slate-700">
                    <div>
                      <span className="font-bold text-slate-900 block mb-0.5">Structure:</span>
                      <p className="bg-slate-50 p-2.5 rounded-xl">{specs.structure}</p>
                    </div>
                    <div>
                      <span className="font-bold text-slate-900 block mb-0.5">Flooring:</span>
                      <p className="bg-slate-50 p-2.5 rounded-xl">{specs.flooring}</p>
                    </div>
                    <div>
                      <span className="font-bold text-slate-900 block mb-0.5">Kitchen:</span>
                      <p className="bg-slate-50 p-2.5 rounded-xl">{specs.kitchen}</p>
                    </div>
                    <div>
                      <span className="font-bold text-slate-900 block mb-0.5">Electrical & Plumbing:</span>
                      <p className="bg-slate-50 p-2.5 rounded-xl">{specs.electrical} • {specs.plumbing}</p>
                    </div>
                  </div>
                </div>
              )}

            </div>

            {/* Right Column: Sticky Contact & Enquiry Sidebar */}
            <div className="space-y-6">
              
              <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xl lg:sticky lg:top-28 space-y-6">
                
                {/* Header CTA */}
                <div className="space-y-1 text-center">
                  <h3 className="text-xl font-extrabold text-slate-900">Interested in {unitNumber}?</h3>
                  <p className="text-xs text-slate-500">Contact SHANMUGA PROMOTERS Chennai Team</p>
                </div>

                {/* Instant Action CTA Buttons */}
                <div className="space-y-3">
                  <button
                    onClick={() => onOpenEnquiry(title)}
                    className="w-full flex items-center justify-center space-x-2 py-3.5 px-4 rounded-xl font-extrabold text-sm text-white bg-amber-600 hover:bg-amber-700 shadow-md shadow-amber-600/30 transition-all cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Enquire Now</span>
                  </button>

                  <a
                    href={`tel:${companyInfo.phone}`}
                    className="w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-xl font-bold text-sm text-slate-800 bg-slate-100 hover:bg-slate-200 transition-colors"
                  >
                    <Phone className="w-4 h-4 text-amber-600" />
                    <span>Call Now ({companyInfo.phone})</span>
                  </a>

                  <a
                    href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-xl font-bold text-sm text-white bg-emerald-600 hover:bg-emerald-700 shadow-md shadow-emerald-600/20 transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>WhatsApp Inquiry</span>
                  </a>
                </div>

                {/* Embedded Quick Form */}
                <div className="pt-6 border-t border-slate-100">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-3 text-center">
                    Book Site Visit
                  </h4>

                  {formSubmitted ? (
                    <div className="p-4 bg-emerald-50 border border-emerald-200 text-center rounded-2xl space-y-2">
                      <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                      <p className="text-xs font-bold text-emerald-900">Site Visit Booked!</p>
                      <p className="text-[11px] text-emerald-700">We will call you shortly to confirm cab pickup.</p>
                    </div>
                  ) : (
                    <form onSubmit={handleInlineFormSubmit} className="space-y-3">
                      <div>
                        <input
                          type="text"
                          required
                          placeholder="Your Name"
                          value={inquiryForm.name}
                          onChange={(e) => setInquiryForm({ ...inquiryForm, name: e.target.value })}
                          className="w-full px-3 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-amber-500 text-slate-900"
                        />
                      </div>
                      <div>
                        <input
                          type="tel"
                          required
                          placeholder="Phone Number"
                          value={inquiryForm.phone}
                          onChange={(e) => setInquiryForm({ ...inquiryForm, phone: e.target.value })}
                          className="w-full px-3 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-amber-500 text-slate-900"
                        />
                      </div>
                      <div>
                        <textarea
                          rows="2"
                          placeholder="Preferred date/time..."
                          value={inquiryForm.message}
                          onChange={(e) => setInquiryForm({ ...inquiryForm, message: e.target.value })}
                          className="w-full px-3 py-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-amber-500 text-slate-900"
                        ></textarea>
                      </div>
                      <button
                        type="submit"
                        className="w-full py-2.5 rounded-xl font-bold text-xs text-white bg-slate-900 hover:bg-amber-600 transition-colors"
                      >
                        Request Callback
                      </button>
                    </form>
                  )}
                </div>

                {/* Assurance Note */}
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-center space-y-1">
                  <span className="text-[11px] font-bold text-slate-700 flex items-center justify-center space-x-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
                    <span>SHANMUGA PROMOTERS Promise</span>
                  </span>
                  <p className="text-[10px] text-slate-500">
                    No booking fees. Direct builder pricing.
                  </p>
                </div>

              </div>

            </div>

          </div>

          {/* Related Properties Carousel/Grid */}
          {relatedProperties.length > 0 && (
            <div className="mt-20 pt-12 border-t border-slate-200">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-2xl font-extrabold text-slate-900">
                    {isPlot ? 'Similar Plots in Chennai' : 'Similar Apartments in Chennai'}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {isPlot
                      ? 'More plots in nearby locations'
                      : 'More apartments with matching configuration or location'}
                  </p>
                </div>
                <Link to={parentPath} className="text-xs font-bold text-amber-700 hover:text-amber-800">
                  View All
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {relatedProperties.map((relProp) => (
                  <PropertyCard key={relProp.id} property={relProp} onQuickEnquire={onOpenEnquiry} />
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    </>
  );
}
