import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Lock, Mail, Phone, MapPin, Clock, ChevronRight } from 'lucide-react';
import { companyInfo } from '../data/company';
import SEOHead from '../components/SEOHead';

export default function PrivacyPolicy() {
  const lastUpdated = 'December 27, 2026';

  return (
    <>
      <SEOHead
        title="Privacy Policy"
        description="Read the Privacy Policy of SHUNMUGA PROMOTERS to understand how customer information, enquiries, and contact details are collected, used, and protected."
      />

      <div className="pt-24 pb-20 bg-slate-50 min-h-screen">
        {/* Hero Header */}
        <section className="bg-slate-900 text-white py-16 mb-12 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl space-y-4">
            <span className="px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-widest bg-amber-500/20 text-amber-300 border border-amber-500/30 inline-flex items-center space-x-2">
              <ShieldCheck className="w-4 h-4" />
              <span>Legal Information</span>
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              Privacy <span className="text-amber-500">Policy</span>
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              This Privacy Policy explains how <strong className="text-white">{companyInfo.name}</strong> collects, uses, and handles personal information when you visit our website or submit a property enquiry.
            </p>
            <p className="text-xs text-slate-400 font-medium">
              Last Updated: {lastUpdated}
            </p>
          </div>
        </section>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Breadcrumbs */}
          <div className="flex items-center space-x-2 text-xs text-slate-500 font-semibold">
            <Link to="/" className="hover:text-amber-600">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-slate-900 font-bold">Privacy Policy</span>
          </div>

          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-sm space-y-10 text-slate-700 leading-relaxed">

            {/* 1. Information We Collect */}
            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">1. Information We Collect</h2>
              <p className="text-sm">
                When you browse our website or contact {companyInfo.name} regarding plots, apartments, or site visits, we may collect the following information that you voluntarily provide:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-sm">
                <li><strong>Full Name:</strong> To identify and address you accurately during communication.</li>
                <li><strong>Phone Number:</strong> To respond to callback requests, enquiry follow-ups, and site visit coordination.</li>
                <li><strong>Email Address:</strong> To share property brochures, details, and written responses when provided.</li>
                <li><strong>Enquiry & Preference Details:</strong> Selected property name, preferred location, budget range, property type (plot or apartment), BHK preference, preferred visit timing, and any message you enter in our forms.</li>
                <li><strong>Basic Technical Data:</strong> Standard browser and device information (such as IP address, browser type, and pages requested) that web servers and hosting providers normally process to deliver the website securely.</li>
              </ul>
            </section>

            {/* 2. How We Use Your Information */}
            <section className="space-y-3 border-t border-slate-100 pt-8">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">2. How We Use Customer Information</h2>
              <p className="text-sm">
                {companyInfo.name} uses the information you provide solely for legitimate real estate customer service and business purposes, including:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-sm">
                <li>Responding to your plot, apartment, pricing, or availability enquiries.</li>
                <li>Arranging and confirming site visits requested by you.</li>
                <li>Sharing property details, floor plans, approval information, or follow-up updates related to your enquiry.</li>
                <li>Improving our website content, property listings, and customer communication.</li>
                <li>Maintaining internal records of enquiries and fulfilling applicable legal obligations.</li>
              </ul>
              <p className="text-sm">
                We do <strong>not</strong> sell, rent, or trade your personal contact information to unrelated marketers.
              </p>
            </section>

            {/* 3. Data Protection & Security */}
            <section className="space-y-3 border-t border-slate-100 pt-8">
              <div className="flex items-center space-x-2">
                <Lock className="w-5 h-5 text-amber-600 shrink-0" />
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">3. Data Protection and Security</h2>
              </div>
              <p className="text-sm">
                We take reasonable administrative and technical steps to protect personal information submitted to us against unauthorized access, misuse, or disclosure. Access to customer enquiry details is restricted to authorized members of our team who need the information to assist you.
              </p>
              <p className="text-sm">
                Please note that no method of data transmission over the internet or electronic storage can be guaranteed to be completely secure. We encourage you not to share sensitive financial credentials, passwords, or government identity documents through general website enquiry forms.
              </p>
            </section>

            {/* 4. Third-Party Services & Data Sharing */}
            <section className="space-y-3 border-t border-slate-100 pt-8">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">4. Third-Party Services and Data Sharing</h2>
              <p className="text-sm">
                Our website links to or embeds certain third-party services to make browsing and communication convenient. When you interact with these services, their respective privacy policies apply:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-sm">
                <li><strong>WhatsApp:</strong> Clicking WhatsApp enquiry links opens WhatsApp so you can message our team directly with your enquiry details.</li>
                <li><strong>Google Maps:</strong> Embedded maps on property detail and contact pages help display property and office locations.</li>
                <li><strong>Google Fonts:</strong> Used to display website typography.</li>
                <li><strong>Social Media Platforms:</strong> Links to our social media channels take you to external platforms outside our control.</li>
              </ul>
              <p className="text-sm">
                We may also share relevant enquiry information only when necessary to provide services you explicitly request (such as coordinating with a legal advisor or bank/lending representative during a property purchase) or when required by applicable law or government authority.
              </p>
            </section>

            {/* 5. Cookies and Website Analytics */}
            <section className="space-y-3 border-t border-slate-100 pt-8">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">5. Cookies and Website Analytics</h2>
              <p className="text-sm">
                This website does not currently run custom third-party advertising trackers or dedicated analytics scripts added by {companyInfo.name}. However, standard hosting services, your web browser, or embedded third-party features (such as Google Maps) may set cookies or use local storage to function properly.
              </p>
              <p className="text-sm">
                You can manage or disable cookies at any time through your browser settings. Please note that disabling certain browser features may affect how embedded maps or external links display.
              </p>
            </section>

            {/* 6. Customer Rights */}
            <section className="space-y-3 border-t border-slate-100 pt-8">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">6. Your Rights and Choices</h2>
              <p className="text-sm">
                If you have shared your contact details with {companyInfo.name}, you may contact us at any time to:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-sm">
                <li>Request access to the contact details we hold from your enquiries.</li>
                <li>Ask us to update or correct inaccurate phone numbers, email addresses, or enquiry preferences.</li>
                <li>Request deletion of your contact information from our enquiry records, subject to any legal or contractual retention requirements.</li>
                <li>Opt out of further follow-up calls or messages regarding property listings.</li>
              </ul>
            </section>

            {/* 7. Policy Updates */}
            <section className="space-y-3 border-t border-slate-100 pt-8">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">7. Changes to This Privacy Policy</h2>
              <p className="text-sm">
                {companyInfo.name} may update this Privacy Policy from time to time to reflect changes in our website features, services, or applicable requirements. Any updates will be published on this page with the revised date above.
              </p>
            </section>

            {/* 8. Contact Information */}
            <section className="space-y-4 border-t border-slate-100 pt-8">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">8. Contact Information</h2>
              <p className="text-sm">
                For questions, concerns, or requests regarding this Privacy Policy or your personal information, please contact {companyInfo.name}:
              </p>
              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200/80 space-y-3 text-sm">
                <p className="font-extrabold text-slate-900 text-base">{companyInfo.name}</p>
                <div className="flex items-start space-x-3">
                  <MapPin className="w-4 h-4 text-amber-600 shrink-0 mt-1" />
                  <span>{companyInfo.address}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="w-4 h-4 text-amber-600 shrink-0" />
                  <a href={`tel:${companyInfo.phone}`} className="font-semibold text-amber-700 hover:underline">
                    {companyInfo.phone}
                  </a>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="w-4 h-4 text-amber-600 shrink-0" />
                  <a href={`mailto:${companyInfo.email}`} className="font-semibold text-amber-700 hover:underline">
                    {companyInfo.email}
                  </a>
                </div>
                <div className="flex items-center space-x-3 text-xs text-slate-500">
                  <Clock className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>{companyInfo.hours}</span>
                </div>
              </div>
            </section>

          </div>

          <div className="text-center pt-2 text-xs text-slate-500">
            See also our{' '}
            <Link to="/terms-and-conditions" className="font-bold text-amber-700 hover:underline">
              Terms and Conditions
            </Link>
            .
          </div>
        </div>
      </div>
    </>
  );
}
