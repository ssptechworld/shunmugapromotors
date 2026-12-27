import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, Mail, Phone, MapPin, Clock, ChevronRight } from 'lucide-react';
import { companyInfo } from '../data/company';
import SEOHead from '../components/SEOHead';

export default function TermsAndConditions() {
  const lastUpdated = 'December 27, 2026';

  return (
    <>
      <SEOHead
        title="Terms and Conditions"
        description="Read the Terms and Conditions for using the SHUNMUGA PROMOTERS website, browsing plots and apartments, submitting enquiries, and scheduling site visits."
      />

      <div className="pt-24 pb-20 bg-slate-50 min-h-screen">
        {/* Hero Header */}
        <section className="bg-slate-900 text-white py-16 mb-12 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl space-y-4">
            <span className="px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-widest bg-amber-500/20 text-amber-300 border border-amber-500/30 inline-flex items-center space-x-2">
              <FileText className="w-4 h-4" />
              <span>Legal Information</span>
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              Terms and <span className="text-amber-500">Conditions</span>
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Please read these Terms and Conditions carefully before using the <strong className="text-white">{companyInfo.name}</strong> website or submitting enquiries for plots and apartments.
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
            <span className="text-slate-900 font-bold">Terms and Conditions</span>
          </div>

          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-sm space-y-10 text-slate-700 leading-relaxed">

            {/* 1. Website Usage Terms */}
            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">1. Website Usage Terms</h2>
              <p className="text-sm">
                By accessing or using this website operated by <strong>{companyInfo.name}</strong>, you agree to comply with these Terms and Conditions. This website is provided for general informational purposes to help prospective buyers explore available plots and apartments and contact our team.
              </p>
              <p className="text-sm">
                You agree not to misuse the website, attempt unauthorized access to its systems, submit false or misleading enquiries, or copy and redistribute website content for unauthorized commercial purposes.
              </p>
            </section>

            {/* 2. Property Enquiry Terms */}
            <section className="space-y-3 border-t border-slate-100 pt-8">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">2. Property Enquiry Terms</h2>
              <p className="text-sm">
                Submitting an enquiry form, requesting a callback, or initiating a WhatsApp conversation through this website indicates your interest in receiving more information from {companyInfo.name}.
              </p>
              <ul className="list-disc pl-6 space-y-2 text-sm">
                <li>An enquiry or callback request does <strong>not</strong> constitute an offer, reservation, allotment, or binding contract for the sale or purchase of any property.</li>
                <li>Please provide accurate contact details so our team can respond efficiently.</li>
                <li>All property transactions are finalized only through formal, executed written agreements after document verification.</li>
              </ul>
            </section>

            {/* 3. Plot & Apartment Listing Information Disclaimer */}
            <section className="space-y-3 border-t border-slate-100 pt-8">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">3. Plot and Apartment Listing Information Disclaimer</h2>
              <p className="text-sm">
                {companyInfo.name} makes reasonable efforts to keep listing details accurate and up to date. However, images, descriptions, dimensions, built-up areas, plot sizes, floor plans, amenities, nearby landmark distances, and specifications shown on this website are provided for general reference only.
              </p>
              <p className="text-sm">
                Some visual images may be representative illustrations. Prospective buyers are encouraged to independently verify all measurements, layout details, approvals, titles, and project specifications against official property documents prior to making any purchasing decision.
              </p>
            </section>

            {/* 4. Property Availability and Price-Change Disclaimer */}
            <section className="space-y-3 border-t border-slate-100 pt-8">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">4. Availability and Price-Change Disclaimer</h2>
              <p className="text-sm">
                All listed plots, apartments, units, and floor options are subject to prior sale and current availability. Displaying a listing on this website does not guarantee that a specific plot or flat remains unsold.
              </p>
              <p className="text-sm">
                Prices displayed on the website (including indicative or "onwards" prices) are subject to change without prior notice and generally exclude applicable taxes, stamp duty, registration fees, maintenance deposits, and other statutory or government charges unless expressly stated in writing.
              </p>
            </section>

            {/* 5. Site Visit and Booking Conditions */}
            <section className="space-y-3 border-t border-slate-100 pt-8">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">5. Site Visit and Booking Conditions</h2>
              <ul className="list-disc pl-6 space-y-2 text-sm">
                <li>Site visits requested through the website, phone, or WhatsApp are subject to scheduling confirmation by the {companyInfo.name} team.</li>
                <li>Any formal property booking or unit hold requires direct confirmation from our authorized sales office, review of applicable property documentation, and execution of the relevant booking or sale agreement.</li>
                <li>Buyers are advised to review all approval documents, ownership records, and agreement clauses thoroughly before proceeding with booking or registration.</li>
              </ul>
            </section>

            {/* 6. Payment and Refund Terms */}
            <section className="space-y-3 border-t border-slate-100 pt-8">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">6. Payment and Refund Terms</h2>
              <p className="text-sm">
                This website does <strong>not</strong> accept online payments, booking advances, or card/UPI transactions.
              </p>
              <p className="text-sm">
                Any booking amount, stage-wise payment schedule, cancellation policy, or refund eligibility applies strictly as set forth in the specific written booking form, allotment letter, or registered sale agreement executed between the buyer and {companyInfo.name} (or the respective property owner/developer). Please request and review the written payment and refund terms before making any payment.
              </p>
            </section>

            {/* 7. Third-Party Links */}
            <section className="space-y-3 border-t border-slate-100 pt-8">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">7. Third-Party Services and External Links</h2>
              <p className="text-sm">
                This website may include links or embeds to third-party services such as Google Maps, WhatsApp, and social media websites. {companyInfo.name} does not control and is not responsible for the content, availability, or practices of external third-party platforms.
              </p>
            </section>

            {/* 8. Limitation of Liability */}
            <section className="space-y-3 border-t border-slate-100 pt-8">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">8. Limitation of Liability</h2>
              <p className="text-sm">
                To the extent permitted by applicable law, {companyInfo.name} shall not be liable for any direct, indirect, incidental, or consequential loss or damage arising from the use of, or inability to use, this website, or from reliance on general listing information displayed here without independent verification and a formal written agreement.
              </p>
            </section>

            {/* 9. Changes to Terms */}
            <section className="space-y-3 border-t border-slate-100 pt-8">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">9. Updates to These Terms</h2>
              <p className="text-sm">
                {companyInfo.name} reserves the right to revise or update these Terms and Conditions at any time by posting the updated version on this page. Continued use of the website following any updates indicates your acceptance of the revised terms.
              </p>
            </section>

            {/* 10. Contact Information */}
            <section className="space-y-4 border-t border-slate-100 pt-8">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">10. Contact Information</h2>
              <p className="text-sm">
                If you have questions regarding these Terms and Conditions or any property listing, please contact {companyInfo.name}:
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
            <Link to="/privacy-policy" className="font-bold text-amber-700 hover:underline">
              Privacy Policy
            </Link>
            .
          </div>
        </div>
      </div>
    </>
  );
}
