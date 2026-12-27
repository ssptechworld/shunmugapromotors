import React from 'react';
import { Building2, ShieldCheck, Award, Users, HeartHandshake, CheckCircle2, Star, Quote } from 'lucide-react';
import { companyInfo, teamData, testimonialsData } from '../data/company';
import StatsSection from '../components/StatsSection';
import CTASection from '../components/CTASection';
import SEOHead from '../components/SEOHead';

export default function About({ onOpenEnquiry }) {
  return (
    <>
      <SEOHead
        title="About Us"
        description="Learn about SHUNMUGA PROMOTERS - Chennai's trusted real estate developer with 15+ years of delivering luxury flats, quality construction, and transparent pricing."
      />

      <div className="pt-24 pb-20 bg-slate-50">
        
        {/* About Hero Header */}
        <section className="bg-slate-900 text-white py-16 relative overflow-hidden mb-16">
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-25"
            style={{ backgroundImage: `url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=80')` }}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/90 to-slate-950/60 pointer-events-none"></div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center max-w-3xl space-y-4">
            <span className="px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-widest bg-amber-500/20 text-amber-300 border border-amber-500/30 inline-block">
              Our Legacy of Excellence
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              Building Homes with <span className="text-amber-500">Trust & Pride</span>
            </h1>
            <p className="text-slate-300 text-base leading-relaxed">
              Since {companyInfo.establishedYear}, SHUNMUGA PROMOTERS has been redefining urban living in Chennai by crafting high-quality, architecturally distinctive residential flats and apartments.
            </p>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          
          {/* Company Story & Mission */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="text-xs font-extrabold uppercase tracking-widest text-amber-600 bg-amber-50 px-3 py-1 rounded-md">
                15+ Years in Chennai
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900 leading-tight">
                Crafting Signature Landmarks across Chennai's Prime Neighborhoods
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                SHUNMUGA PROMOTERS was founded with a singular commitment: to deliver world-class homes with uncompromising quality, 100% legal clarity, and on-time completion across Chennai, Tamil Nadu.
              </p>
              <p className="text-slate-600 text-sm leading-relaxed">
                From luxury 4 BHK penthouses along the East Coast Road to smart 2 BHK apartments in OMR and executive residences in Anna Nagar, every project reflects thoughtful architectural planning, Vaastu compliance, and Grade-A construction standards.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-sm flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center font-bold">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">RERA Approved</h4>
                    <p className="text-[10px] text-slate-500">100% Legal Transparency</p>
                  </div>
                </div>

                <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-sm flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center font-bold">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">Award Winning</h4>
                    <p className="text-[10px] text-slate-500">Architectural Distinction</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Side Image Frame */}
            <div className="relative">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl bg-slate-200 border-4 border-white">
                <img
                  src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80"
                  alt="SHUNMUGA PROMOTERS Building"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-slate-900 text-white p-6 rounded-3xl shadow-xl hidden sm:block max-w-xs space-y-1">
                <div className="text-2xl font-extrabold text-amber-400">1,450+</div>
                <div className="text-xs font-bold">Families Living Comfortably</div>
                <div className="text-[10px] text-slate-400">Across 50+ Completed Projects</div>
              </div>
            </div>
          </div>

          {/* Leadership Team */}
          <div className="space-y-10">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <h2 className="text-3xl font-extrabold text-slate-900">Our Leadership Team</h2>
              <p className="text-slate-600 text-sm">
                Meet the visionary civil engineers, architects, and customer success leaders driving SHUNMUGA PROMOTERS.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {teamData.map((member, idx) => (
                <div key={idx} className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-md hover:shadow-xl transition-all space-y-4 text-center">
                  <div className="w-32 h-32 mx-auto rounded-full overflow-hidden border-4 border-amber-500/20 shadow-inner">
                    <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">{member.name}</h3>
                    <p className="text-xs font-bold text-amber-600">{member.role}</p>
                    <p className="text-[11px] text-slate-400 font-semibold">{member.experience}</p>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed italic">
                    "{member.bio}"
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Customer Testimonials Section */}
          <div className="bg-slate-900 rounded-3xl p-8 sm:p-12 text-white space-y-8 relative overflow-hidden">
            <div className="text-center max-w-2xl mx-auto space-y-2 relative z-10">
              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-amber-500/20 text-amber-300">
                Verified Resident Reviews
              </span>
              <h2 className="text-3xl font-extrabold">What Our Homeowners Say</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
              {testimonialsData.map((t) => (
                <div key={t.id} className="bg-slate-800/80 border border-slate-700/80 p-6 rounded-2xl flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center space-x-1 text-amber-400">
                      {[...Array(t.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400" />
                      ))}
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed italic">
                      "{t.quote}"
                    </p>
                  </div>

                  <div className="flex items-center space-x-3 pt-4 border-t border-slate-700">
                    <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover border border-amber-500" />
                    <div>
                      <h4 className="text-xs font-bold text-white">{t.name}</h4>
                      <p className="text-[10px] text-amber-400">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Stats Section */}
        <div className="mt-20">
          <StatsSection />
        </div>

        {/* CTA Banner */}
        <CTASection onOpenEnquiry={onOpenEnquiry} />

      </div>
    </>
  );
}
