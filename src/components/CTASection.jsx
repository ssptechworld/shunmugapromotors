import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, ArrowRight, Calendar } from 'lucide-react';
import { companyInfo } from '../data/company';

export default function CTASection({ onOpenEnquiry }) {
  return (
    <section className="py-20 bg-slate-900 relative overflow-hidden text-white">
      {/* Background Image Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-15 mix-blend-overlay"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80')` }}
      ></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
        <span className="px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-widest bg-amber-500/20 text-amber-300 border border-amber-500/30 inline-block">
          Start Your Journey Today
        </span>

        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
          Ready to Find Your New Home in Chennai?
        </h2>

        <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto font-light leading-relaxed">
          Book a complimentary site visit with our senior property advisors. We provide free cab pickup, clear title verification, and instant bank loan pre-approvals.
        </p>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/contact"
            className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-base text-slate-900 bg-amber-500 hover:bg-amber-400 shadow-xl shadow-amber-500/20 hover:scale-105 active:scale-95 transition-all flex items-center justify-center space-x-2"
          >
            <Calendar className="w-5 h-5" />
            <span>Book Free Site Visit</span>
            <ArrowRight className="w-4 h-4 ml-1" />
          </Link>

          <a
            href={`tel:${companyInfo.phone}`}
            className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-base text-white bg-slate-800/80 hover:bg-slate-800 border border-slate-700 hover:border-amber-500/50 transition-all flex items-center justify-center space-x-2"
          >
            <Phone className="w-5 h-5 text-amber-400" />
            <span>Call {companyInfo.phone}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
