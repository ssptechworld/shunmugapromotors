import React, { useState, useEffect } from 'react';
import { Link as RouterLink, useLocation as useRouterLocation } from 'react-router-dom';
import { Building2, Menu, X, Phone, ChevronRight } from 'lucide-react';
import { companyInfo } from '../data/company';

export default function Navbar({ onOpenEnquiry }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useRouterLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Plots', path: '/plots' },
    { name: 'Apartments', path: '/apartments' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact Us', path: '/contact' },
  ];

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${isScrolled
          ? 'glass-header shadow-md border-b border-slate-200/60 py-3'
          : 'bg-white/95 backdrop-blur-sm border-b border-slate-100 py-4'
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">

            {/* Brand Logo */}
            <RouterLink to="/" className="flex items-center space-x-3 group">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-600 to-amber-400 text-white shadow-md shadow-amber-500/20 group-hover:scale-105 transition-transform">
                <Building2 className="w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 leading-none">
                  SHANMUGA <span className="text-amber-600">PROMOTERS</span>
                </span>
                <span className="text-[10px] tracking-widest uppercase font-semibold text-slate-500 mt-0.5">
                  Real estate consultants
                </span>
              </div>
            </RouterLink>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
              {navLinks.map((link) => {
                const active = isActive(link.path);
                return (
                  <RouterLink
                    key={link.name}
                    to={link.path}
                    className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${active
                      ? 'bg-amber-50 text-amber-700 font-bold'
                      : 'text-slate-700 hover:text-amber-600 hover:bg-slate-50'
                      }`}
                  >
                    {link.name}
                  </RouterLink>
                );
              })}
            </nav>

            {/* Right Actions (Call & Enquire Button) */}
            <div className="hidden md:flex items-center space-x-4">
              <a
                href={`tel:${companyInfo.phone}`}
                className="hidden lg:flex items-center space-x-2 text-xs font-semibold text-slate-700 hover:text-amber-600 transition-colors bg-slate-100/80 px-3 py-2 rounded-xl"
              >
                <Phone className="w-3.5 h-3.5 text-amber-600" />
                <span>{companyInfo.phone}</span>
              </a>

              <button
                onClick={() => onOpenEnquiry()}
                className="px-5 py-2.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-700 hover:to-amber-600 shadow-md shadow-amber-600/25 hover:shadow-lg hover:shadow-amber-600/35 active:scale-95 transition-all cursor-pointer"
              >
                Enquire Now
              </button>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="flex md:hidden items-center space-x-2">
              <button
                onClick={() => onOpenEnquiry()}
                className="px-3 py-1.5 rounded-lg text-xs font-bold text-white bg-amber-600 hover:bg-amber-700 transition-colors"
              >
                Enquire
              </button>

              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 text-slate-700 rounded-xl hover:bg-slate-100 focus:outline-none"
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-30 bg-slate-950/60 backdrop-blur-xs md:hidden" onClick={() => setIsMobileMenuOpen(false)}>
          <div
            className="fixed inset-y-0 right-0 w-4/5 max-w-sm bg-white shadow-2xl p-6 flex flex-col justify-between z-40 animate-slideLeft"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-slate-100">
                <div className="flex items-center space-x-2">
                  <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-amber-600 text-white">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <span className="font-extrabold text-slate-900 text-lg">SHANMUGA PROMOTERS</span>
                </div>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 text-slate-400 hover:text-slate-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="py-6 space-y-2">
                {navLinks.map((link) => {
                  const active = isActive(link.path);
                  return (
                    <RouterLink
                      key={link.name}
                      to={link.path}
                      className={`flex items-center justify-between px-4 py-3 rounded-xl text-base font-semibold transition-colors ${active
                        ? 'bg-amber-50 text-amber-700 font-bold'
                        : 'text-slate-700 hover:bg-slate-50'
                        }`}
                    >
                      <span>{link.name}</span>
                      <ChevronRight className={`w-4 h-4 ${active ? 'text-amber-600' : 'text-slate-400'}`} />
                    </RouterLink>
                  );
                })}
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100 space-y-3">
              <a
                href={`tel:${companyInfo.phone}`}
                className="flex items-center justify-center space-x-2 w-full py-3 rounded-xl text-sm font-semibold text-slate-800 bg-slate-100"
              >
                <Phone className="w-4 h-4 text-amber-600" />
                <span>Call {companyInfo.phone}</span>
              </a>

              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenEnquiry();
                }}
                className="w-full py-3 rounded-xl font-bold text-sm text-white bg-amber-600 hover:bg-amber-700 shadow-md shadow-amber-600/20"
              >
                Enquire Now
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
