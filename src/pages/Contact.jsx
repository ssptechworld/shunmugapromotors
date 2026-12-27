import React, { useState } from 'react';
import { 
  MapPin, Phone, Mail, Clock, Send, MessageSquare, CheckCircle2, 
  HelpCircle, ChevronDown, ChevronUp, Building2 
} from 'lucide-react';
import { companyInfo, faqsData } from '../data/company';
import SEOHead from '../components/SEOHead';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    propertyInterest: 'General Enquiry',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;
    setIsSubmitted(true);
  };

  const whatsappNumber = companyInfo.whatsapp.replace(/[^0-9]/g, '');
  const whatsappMessage = encodeURIComponent(
    `Hello SHUNMUGA PROMOTERS Chennai, I would like to schedule a site visit / inquire about properties.`
  );

  return (
    <>
      <SEOHead
        title="Contact Us & Site Visit"
        description="Get in touch with SHUNMUGA PROMOTERS Chennai corporate office. Schedule a free site visit or speak with our property experts."
      />

      <div className="pt-24 pb-20 bg-slate-50 min-h-screen">
        
        {/* Contact Hero */}
        <div className="bg-slate-900 text-white py-16 mb-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl space-y-3">
            <span className="px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-widest bg-amber-500/20 text-amber-300 inline-block">
              We're Here to Help
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              Contact <span className="text-amber-500">SHUNMUGA PROMOTERS</span>
            </h1>
            <p className="text-slate-300 text-sm sm:text-base">
              Visit our Chennai office, schedule a free site visit with complimentary cab pickup, or talk directly with our property managers.
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          {/* Main Grid: Form & Info Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            
            {/* Left Contact Form (2 Columns wide) */}
            <div className="lg:col-span-2 bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/80 shadow-lg space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Send Us a Message</h2>
                <p className="text-xs text-slate-500 mt-1">Fill out the form below and our team will get back to you within 2 hours.</p>
              </div>

              {isSubmitted ? (
                <div className="py-12 text-center space-y-4 bg-amber-50/50 rounded-2xl border border-amber-200">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-100 text-emerald-600">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">Thank You, {formData.name}!</h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto">
                    Your request regarding <span className="font-semibold text-slate-800">{formData.propertyInterest}</span> has been received. Our team will contact you at <span className="font-semibold text-slate-800">{formData.phone}</span>.
                  </p>
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({ name: '', phone: '', email: '', propertyInterest: 'General Enquiry', message: '' });
                    }}
                    className="px-6 py-2.5 bg-amber-600 text-white font-bold text-xs rounded-xl shadow-md"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Ramesh V"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 text-slate-900"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                        Phone Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 text-slate-900"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        placeholder="name@domain.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 text-slate-900"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                        Interested Location / Flat
                      </label>
                      <select
                        value={formData.propertyInterest}
                        onChange={(e) => setFormData({ ...formData, propertyInterest: e.target.value })}
                        className="w-full px-4 py-3 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 font-medium text-slate-800"
                      >
                        <option value="General Enquiry">General Enquiry</option>
                        <option value="Anna Nagar Projects">Anna Nagar Projects</option>
                        <option value="OMR IT Corridor">OMR IT Corridor Projects</option>
                        <option value="Velachery Projects">Velachery Projects</option>
                        <option value="T. Nagar Projects">T. Nagar Projects</option>
                        <option value="Adyar & ECR Penthouses">Adyar & ECR Penthouses</option>
                        <option value="Porur & Tambaram">Porur & Tambaram</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Message / Special Requirements
                    </label>
                    <textarea
                      rows="4"
                      placeholder="Specify your budget range, preferred BHK configuration, or site visit date..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 text-slate-900"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center space-x-2 py-4 px-6 font-extrabold text-sm text-white bg-amber-600 hover:bg-amber-700 rounded-xl shadow-lg shadow-amber-600/30 transition-all cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Enquiry</span>
                  </button>
                </form>
              )}
            </div>

            {/* Right Side Info Cards & Direct WhatsApp */}
            <div className="space-y-6">
              
              {/* Contact Info Card */}
              <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-md space-y-6">
                <h3 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-3">
                  Corporate Office
                </h3>

                <ul className="space-y-4 text-xs">
                  <li className="flex items-start space-x-3">
                    <MapPin className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-slate-900 block">Address:</span>
                      <span className="text-slate-600 leading-relaxed">{companyInfo.address}</span>
                    </div>
                  </li>

                  <li className="flex items-start space-x-3">
                    <Phone className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-slate-900 block">Phone Lines:</span>
                      <a href={`tel:${companyInfo.phone}`} className="text-amber-700 font-bold hover:underline block">
                        {companyInfo.phone}
                      </a>
                      {companyInfo.altPhone && (
                        <a href={`tel:${companyInfo.altPhone}`} className="text-slate-600 block">
                          {companyInfo.altPhone}
                        </a>
                      )}
                    </div>
                  </li>

                  <li className="flex items-start space-x-3">
                    <Mail className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-slate-900 block">Email:</span>
                      <a href={`mailto:${companyInfo.email}`} className="text-slate-600 hover:text-amber-600 block">
                        {companyInfo.email}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start space-x-3 pt-2 border-t border-slate-100">
                    <Clock className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold text-slate-900 block">Working Hours:</span>
                      <span className="text-slate-600">{companyInfo.hours}</span>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Direct WhatsApp Callout */}
              <div className="bg-emerald-700 text-white rounded-3xl p-6 shadow-lg space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="p-3 rounded-2xl bg-white/20 text-white">
                    <MessageSquare className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-base">Instant WhatsApp Chat</h4>
                    <p className="text-xs text-emerald-100">Speak with our sales manager directly</p>
                  </div>
                </div>

                <a
                  href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-xl font-extrabold text-xs text-emerald-950 bg-white hover:bg-emerald-50 transition-colors shadow-md"
                >
                  <MessageSquare className="w-4 h-4 text-emerald-600" />
                  <span>Start WhatsApp Chat</span>
                </a>
              </div>

            </div>

          </div>

          {/* Google Maps Location Section */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-md space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-bold text-slate-900">Find Us in Anna Nagar, Chennai</h3>
                <p className="text-xs text-slate-500">100 Feet Road, Anna Nagar West, Chennai</p>
              </div>
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(companyInfo.address)}`}
                target="_blank"
                rel="noreferrer"
                className="hidden sm:flex items-center space-x-1.5 text-xs font-bold text-amber-700 hover:text-amber-800 bg-amber-50 px-4 py-2 rounded-xl border border-amber-200"
              >
                <MapPin className="w-4 h-4" />
                <span>Open in Google Maps</span>
              </a>
            </div>

            <div className="aspect-[16/7] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
              <iframe
                title="SHUNMUGA PROMOTERS Office Map"
                className="w-full h-full border-0"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(companyInfo.address)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                loading="lazy"
              ></iframe>
            </div>
          </div>

          {/* FAQs Accordion Section */}
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-md space-y-6">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-amber-100 text-amber-800">
                Got Questions?
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900">Frequently Asked Questions</h2>
            </div>

            <div className="max-w-3xl mx-auto divide-y divide-slate-100">
              {faqsData.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div key={idx} className="py-4">
                    <button
                      onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                      className="w-full flex items-center justify-between text-left focus:outline-none group cursor-pointer"
                    >
                      <span className="text-base font-bold text-slate-900 group-hover:text-amber-600 transition-colors">
                        {faq.question}
                      </span>
                      {isOpen ? (
                        <ChevronUp className="w-5 h-5 text-amber-600 shrink-0" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                      )}
                    </button>
                    {isOpen && (
                      <p className="mt-3 text-sm text-slate-600 leading-relaxed animate-fadeIn">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
