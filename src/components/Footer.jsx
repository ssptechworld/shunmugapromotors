import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, MapPin, Phone, Mail, Clock, ArrowUp, Globe, Share2, MessageCircle, Tv, ShieldCheck } from 'lucide-react';
import { companyInfo } from '../data/company';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800/80">

          {/* Col 1: Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-amber-600 text-white font-bold">
                <Building2 className="w-6 h-6" />
              </div>
              <span className="text-2xl font-extrabold tracking-tight text-white">
                SHUNMUGA <span className="text-amber-500">PROMOTERS</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Chennai's premier real estate developer offering luxury 2 BHK, 3 BHK & 4 BHK flats with CMDA/RERA approval across Anna Nagar, Velachery, OMR & prime localities.
            </p>
            <div className="flex items-center space-x-3 pt-2">
              <a
                href={companyInfo.socials.facebook}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-900 flex items-center justify-center text-slate-400 hover:text-amber-400 hover:bg-slate-800 transition-colors"
                aria-label="Website"
              >
                <Globe className="w-4 h-4" />
              </a>
              <a
                href={companyInfo.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-900 flex items-center justify-center text-slate-400 hover:text-amber-400 hover:bg-slate-800 transition-colors"
                aria-label="Share"
              >
                <Share2 className="w-4 h-4" />
              </a>
              <a
                href={companyInfo.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-900 flex items-center justify-center text-slate-400 hover:text-amber-400 hover:bg-slate-800 transition-colors"
                aria-label="Chat"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href={companyInfo.socials.youtube}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-slate-900 flex items-center justify-center text-slate-400 hover:text-amber-400 hover:bg-slate-800 transition-colors"
                aria-label="Videos"
              >
                <Tv className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="text-white font-bold text-base mb-4 tracking-wider uppercase text-xs">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-amber-400 transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/plots" className="hover:text-amber-400 transition-colors">Plots</Link>
              </li>
              <li>
                <Link to="/apartments" className="hover:text-amber-400 transition-colors">Apartments</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-amber-400 transition-colors">About SHUNMUGA PROMOTERS</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-amber-400 transition-colors">Contact Us & Site Visit</Link>
              </li>
              <li>
                <Link to="/apartments?propertyType=2+BHK+Flat" className="hover:text-amber-400 transition-colors">2 BHK Apartments</Link>
              </li>
              <li>
                <Link to="/apartments?propertyType=3+BHK+Flat" className="hover:text-amber-400 transition-colors">3 BHK Luxury Flats</Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-amber-400 transition-colors">Privacy Policy</Link>
              </li>
              <li>
                <Link to="/terms-and-conditions" className="hover:text-amber-400 transition-colors">Terms and Conditions</Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Prime Chennai Locations */}
          <div>
            <h4 className="text-white font-bold text-base mb-4 tracking-wider uppercase text-xs">Popular Chennai Localities</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/apartments?location=Anna+Nagar" className="hover:text-amber-400 transition-colors flex items-center space-x-1.5">
                  <span>Anna Nagar West & East</span>
                </Link>
              </li>
              <li>
                <Link to="/apartments?location=OMR" className="hover:text-amber-400 transition-colors flex items-center space-x-1.5">
                  <span>OMR IT Corridor & Perungudi</span>
                </Link>
              </li>
              <li>
                <Link to="/apartments?location=Velachery" className="hover:text-amber-400 transition-colors flex items-center space-x-1.5">
                  <span>Velachery Bypass</span>
                </Link>
              </li>
              <li>
                <Link to="/apartments?location=T.+Nagar" className="hover:text-amber-400 transition-colors flex items-center space-x-1.5">
                  <span>T. Nagar Central</span>
                </Link>
              </li>
              <li>
                <Link to="/apartments?location=Adyar" className="hover:text-amber-400 transition-colors flex items-center space-x-1.5">
                  <span>Adyar & ECR Coast</span>
                </Link>
              </li>
              <li>
                <Link to="/apartments?location=Porur" className="hover:text-amber-400 transition-colors flex items-center space-x-1.5">
                  <span>Porur & Mount Poonamallee</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact Info */}
          <div>
            <h4 className="text-white font-bold text-base mb-4 tracking-wider uppercase text-xs">Head Office</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <span className="text-slate-400">{companyInfo.address}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-amber-500 shrink-0" />
                <a href={`tel:${companyInfo.phone}`} className="hover:text-amber-400 transition-colors">
                  {companyInfo.phone}
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-amber-500 shrink-0" />
                <a href={`mailto:${companyInfo.email}`} className="hover:text-amber-400 transition-colors">
                  {companyInfo.email}
                </a>
              </li>
              <li className="flex items-center space-x-3 text-xs text-slate-400 pt-1">
                <Clock className="w-4 h-4 text-amber-500 shrink-0" />
                <span>{companyInfo.hours}</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 space-y-4 sm:space-y-0">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>© {new Date().getFullYear()} SHUNMUGA PROMOTERS. All Rights Reserved. RERA Registered Builder.</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <Link to="/privacy-policy" className="hover:text-amber-400 transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-amber-400 transition-colors">
              Terms and Conditions
            </Link>
            <button
              onClick={scrollToTop}
              className="flex items-center space-x-1.5 p-2 rounded-lg bg-slate-900 text-slate-400 hover:text-white hover:bg-amber-600 transition-all cursor-pointer"
              title="Scroll to Top"
            >
              <ArrowUp className="w-4 h-4" />
              <span className="hidden sm:inline">Top</span>
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
