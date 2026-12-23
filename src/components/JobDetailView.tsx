import React from 'react';
import { JobCard } from '../types';
import { ArrowLeft, Calendar, FileText, Globe, Landmark, BadgeCheck, CheckCircle2, Award, Shield, AlertCircle, Sparkles, MessageSquare, Facebook, Twitter, Linkedin, Mail, Youtube, Instagram, Send, MessageCircle } from 'lucide-react';

interface JobDetailViewProps {
  job: JobCard;
  onBack: () => void;
  onApplySimulate: (jobTitle: string) => void;
}

export default function JobDetailView({ job, onBack, onApplySimulate }: JobDetailViewProps) {
  // Simulate download for PDF files or open official/external direct link
  const handlePdfDownload = (fileName: string) => {
    // If the job has a notification link or website, redirect to it. Otherwise, open the sample official PDF notification saved locally in public folder
    const hasNotificationLink = job.notificationLink && (job.notificationLink.startsWith('http') || job.notificationLink.includes('.gov') || job.notificationLink.includes('.in') || job.notificationLink.includes('.org') || job.notificationLink.includes('.com'));
    const hasWebsiteLink = job.officialWebsite && (job.officialWebsite.startsWith('http') || job.officialWebsite.includes('.gov') || job.officialWebsite.includes('.in') || job.officialWebsite.includes('.org') || job.officialWebsite.includes('.com'));

    if (hasNotificationLink) {
      const url = job.notificationLink.startsWith('http') ? job.notificationLink : `https://${job.notificationLink}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    } else if (hasWebsiteLink) {
      const url = job.officialWebsite.startsWith('http') ? job.officialWebsite : `https://${job.officialWebsite}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      window.open('/official_notification.pdf', '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen py-6 px-4 md:px-6 w-full overflow-hidden" id={`job-detail-${job.id}`}>
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Navigation & Actions Top Strip */}
        <div className="flex items-center justify-between">
          <button
            type="button"
            id="back-to-jobs-btn"
            onClick={onBack}
            className="flex items-center space-x-2 text-sm text-gray-600 hover:text-[#1E57C3] font-semibold transition-colors bg-white px-4 py-2 rounded-lg border border-gray-200 shadow-sm cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Job Listings</span>
          </button>
        </div>

        {/* Primary Advertisement Board Header */}
        <div className="bg-[#0B1528] rounded-2xl p-6 md:p-8 text-white shadow-lg relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6" id="detail-board-header">
          {/* Background visuals */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="space-y-4 flex-1">
            <div className="space-y-2">
              <span className="bg-blue-600 text-[11px] font-bold tracking-widest uppercase px-3 py-1 rounded-full text-blue-100 inline-block">
                {job.categoryLabel || 'Central Recruitment'}
              </span>
              <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight leading-tight">
                {job.title} Recruitment Notification 2026
              </h1>
              <p className="text-blue-200 font-medium text-sm md:text-base">
                Conducted by: <span className="font-bold underline">{job.conductingBody}</span>
              </p>
            </div>

            <div className="border-t border-slate-800/80 pt-4 flex flex-wrap items-center gap-5 text-xs text-slate-300">
              <div>
                Qualification: <span className="text-white font-semibold">{job.qualification}</span>
              </div>
              <div className="hidden sm:block text-slate-700">|</div>
              <div>
                Close Date: <span className="text-rose-400 font-bold">{job.lastDate}</span>
              </div>
            </div>
          </div>

          {/* Premium official thumbnail */}
          <div className="w-24 h-24 md:w-28 md:h-28 rounded-xl overflow-hidden shrink-0 border border-slate-800 shadow-md bg-slate-900/40 relative">
            <img 
              src="/src/assets/images/delta_sigma_careers_banner_1782539434953.jpg" 
              alt="An Intelligent Job Recommendation System Logo" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* Short Summary Description */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8 shadow-sm space-y-3">
          <h2 className="text-lg font-bold text-gray-900 border-l-4 border-blue-600 pl-3">
            Post Overview & Brief Details
          </h2>
          <p className="text-gray-600 leading-relaxed text-sm md:text-base">
            {job.fullDesc || job.shortDesc}
          </p>
        </div>

        {/* Intelligent Job Recommendation System Widescreen Brand Banner (Requested 16:9 Thumbnail for all posts) */}
        <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm overflow-hidden" id="details-brand-banner">
          <div className="aspect-video w-full rounded-xl overflow-hidden border border-gray-150/80 shadow-inner bg-slate-100 relative">
            <img 
              src="/src/assets/images/delta_sigma_careers_banner_1782539434953.jpg" 
              alt="An Intelligent Job Recommendation System Official Banner" 
              className="w-full h-full object-cover select-none"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="pt-2 text-center">
            <p className="text-[10px] text-gray-400 font-mono tracking-wider">
              An Intelligent Job Recommendation System Using ML Techniques - Authentic Gazette Integrity Guard Activated
            </p>
          </div>
        </div>

        {/* Important Dates (Stacked - Full Width) */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8 shadow-sm space-y-4">
          <div className="flex items-center space-x-2 border-b border-gray-100 pb-3">
            <Calendar className="w-5 h-5 text-blue-600" />
            <h2 className="text-lg font-bold text-gray-900">Important Schedule Dates</h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div className="flex justify-between py-2 border-b border-dashed border-gray-100 sm:border-b-0">
              <span className="text-gray-500">Application Begin Registration:</span>
              <span className="font-semibold text-gray-800">{job.importantDates?.appStart || 'Announced'}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-dashed border-gray-100 sm:border-b-0">
              <span className="text-gray-500 font-semibold text-rose-600">Last Date to Submit Online:</span>
              <span className="font-bold text-rose-600">{job.importantDates?.lastDateToApply || job.lastDate}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-dashed border-gray-100 sm:border-b-0">
              <span className="text-gray-500">Last Date to Deposit Fees:</span>
              <span className="font-semibold text-gray-800">{job.importantDates?.feePaymentLastDate || 'Same as deadline'}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-dashed border-gray-100 sm:border-b-0">
              <span className="text-gray-500">Exam Assessment Schedule Date:</span>
              <span className="font-bold text-[#1E57C3]">{job.importantDates?.examDate || 'Announced shortly'}</span>
            </div>
            <div className="flex justify-between py-2 sm:col-span-2">
              <span className="text-gray-500">Admit Card Availability:</span>
              <span className="font-semibold text-gray-800">{job.importantDates?.admitCardRelease || '10 Days before Exam'}</span>
            </div>
          </div>
        </div>

        {/* Application Fee (Stacked - Full Width) */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8 shadow-sm space-y-4">
          <div className="flex items-center space-x-2 border-b border-gray-100 pb-3">
            <Landmark className="w-5 h-5 text-emerald-600" />
            <h2 className="text-lg font-bold text-gray-900">Application Processing Fees</h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div className="flex justify-between py-2 border-b border-dashed border-gray-100 sm:border-b-0">
              <span className="text-gray-500">General / OBC / EWS Category:</span>
              <span className="font-bold text-gray-800">{job.applicationFee?.generalObcEws || '₹100/-'}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-dashed border-gray-100 sm:border-b-0">
              <span className="text-gray-500">SC / ST / PH Quota:</span>
              <span className="font-semibold text-emerald-700">{job.applicationFee?.scStPh || '₹0/-'}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-dashed border-gray-100 sm:border-b-0">
              <span className="text-gray-500">All Category Female Candidates:</span>
              <span className="font-semibold text-emerald-700">{job.applicationFee?.allCategoryFemale || '₹0/- (Exempted)'}</span>
            </div>
            <div className="py-2 sm:col-span-2">
              <span className="text-[11px] text-gray-400 block font-mono">Payment Mode Gateway:</span>
              <span className="text-xs text-gray-700 font-medium">
                {job.applicationFee?.paymentMode || 'Net Banking, Credit, Debit Cards, or BHIM UPI'}
              </span>
            </div>
          </div>
        </div>

        {/* Age limit cut-off criteria (Stacked - Full Width) */}
        {job.ageLimit && (
          <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8 shadow-sm space-y-3">
            <h2 className="text-lg font-bold text-gray-950 border-l-4 border-amber-500 pl-3">
              Age Limit Criteria <span className="text-xs font-normal text-gray-500">(As of {job.ageLimit.asOfDate || 'cut-off date'})</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-1">
              <div className="bg-amber-50/50 p-3 rounded-xl border border-amber-100/50">
                <div className="text-[11px] text-amber-800 font-bold uppercase font-sans">Minimum Age</div>
                <div className="text-xl font-extrabold text-amber-950">{job.ageLimit.minAge || '18 Years'}</div>
              </div>
              <div className="bg-amber-50/50 p-3 rounded-xl border border-amber-100/50">
                <div className="text-[11px] text-amber-800 font-bold uppercase font-sans">Maximum Age</div>
                <div className="text-xl font-extrabold text-amber-950">{job.ageLimit.maxAge || '32 Years'}</div>
              </div>
              <div className="sm:col-span-2 bg-gray-50 p-3 rounded-xl border border-gray-200 text-xs text-gray-600 flex items-center">
                <p>
                  <strong>Quota Age Relaxations Limit: </strong>
                  {job.ageLimit.relaxationNote || 'Age relaxation is extra as per rules for reserved candidate classes.'}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Total Vacancies Section */}
        {job.vacancies && job.vacancies.length > 0 && (
          <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
            <div className="p-6 border-b border-gray-100 bg-gray-50/70">
              <h2 className="text-lg font-bold text-gray-900">Total Vacancy Details</h2>
              <p className="text-xs text-gray-400 mt-1">Declared vacancies breakdown across various cadre levels.</p>
            </div>
            <div className="divide-y divide-gray-100">
              {job.vacancies.map((vac, index) => (
                <div key={index} className="p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 hover:bg-slate-50/50">
                  <div className="font-bold text-gray-900 text-sm">{vac.postName}</div>
                  <div className="font-mono font-bold text-[#1E57C3]">
                    <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-md border border-blue-100 text-xs font-bold">
                      {vac.totalPosts} Posts
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Educational & Professional Eligibility Section */}
        {job.vacancies && job.vacancies.length > 0 && (
          <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm space-y-4">
            <div className="border-b border-gray-100 pb-3">
              <h2 className="text-lg font-bold text-gray-900">Educational / Professional Eligibility Criteria</h2>
              <p className="text-xs text-gray-400 mt-1">Minimum qualification criteria required for eligibility.</p>
            </div>
            <div className="space-y-4">
              {job.vacancies.map((vac, index) => (
                <div key={index} className="space-y-1.5 p-3.5 bg-slate-50/80 rounded-xl border border-slate-100">
                  <div className="font-bold text-gray-800 text-xs uppercase tracking-wide">{vac.postName} Requirements:</div>
                  <div className="text-sm text-gray-600 leading-relaxed font-medium">
                    {vac.eligibility}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Physical Eligibility (specifically requested for RRB Group D) */}
        {job.physicalEligibility && (
          <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm p-6 space-y-4">
            <h2 className="text-lg font-bold text-gray-900 border-l-4 border-indigo-600 pl-3">
              Physical Eligibility Standards
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-1">
              {/* Male Candidates */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3 shadow-sm">
                <div className="inline-block bg-[#1E57C3] text-white px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider">
                  Male Candidates
                </div>
                <div className="space-y-3.5 text-xs text-gray-700 leading-relaxed font-sans">
                  <div>
                    <strong className="text-gray-900 block font-semibold text-sm mb-1">Weight Lift Standards:</strong>
                    <span>{job.physicalEligibility.maleLift}</span>
                  </div>
                  <div className="border-t border-gray-200 pt-2">
                    <strong className="text-gray-900 block font-semibold text-sm mb-1">Running Race Standards:</strong>
                    <span>{job.physicalEligibility.maleRun || 'Run 1000m in 4 minutes 15 seconds'}</span>
                  </div>
                </div>
              </div>

              {/* Female Candidates */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3 shadow-sm">
                <div className="inline-block bg-pink-600 text-white px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider">
                  Female Candidates
                </div>
                <div className="space-y-3.5 text-xs text-gray-700 leading-relaxed font-sans">
                  <div>
                    <strong className="text-gray-900 block font-semibold text-sm mb-1">Weight Lift Standards:</strong>
                    <span>{job.physicalEligibility.femaleLift}</span>
                  </div>
                  <div className="border-t border-gray-200 pt-2">
                    <strong className="text-gray-900 block font-semibold text-sm mb-1">Running Race Standards:</strong>
                    <span>{job.physicalEligibility.femaleRun || 'Run 1000m in 5 minutes 40 seconds'}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Custom Rich SBI PO 2026 Tables & Data */}
        {job.id === 'sbi-po-2026' && (
          <div className="space-y-6" id="sbi-detailed-notif-tables">
            
            {/* 1. SBI PO Recruitment Overview Table */}
            <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm" id="sbi-overview-table-card">
              <div className="p-5 border-b border-gray-100 bg-blue-50/50 flex items-center space-x-2">
                <Award className="w-5 h-5 text-[#1E57C3]" />
                <h3 className="text-base font-bold text-gray-900">SBI PO 2026 Notification Overview</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm border-collapse" id="sbi-overview-table">
                  <thead>
                    <tr className="bg-slate-50 text-gray-600 uppercase text-[11px] font-bold tracking-wider border-b border-gray-200">
                      <th className="p-4">Particulars</th>
                      <th className="p-4">Official Recruitment Details</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    <tr className="hover:bg-slate-50/50">
                      <td className="p-4 font-semibold text-gray-700">Recruiting Organization</td>
                      <td className="p-4 text-gray-600 font-medium">State Bank of India (SBI)</td>
                    </tr>
                    <tr className="hover:bg-slate-50/50">
                      <td className="p-4 font-semibold text-gray-700">Post Name</td>
                      <td className="p-4 text-gray-600">Probationary Officers (PO)</td>
                    </tr>
                    <tr className="hover:bg-slate-50/50">
                      <td className="p-4 font-semibold text-gray-700">Advertisement No.</td>
                      <td className="p-4 text-gray-600 font-mono">CRPD/PO/2026-27/09</td>
                    </tr>
                    <tr className="hover:bg-slate-50/50">
                      <td className="p-4 font-semibold text-gray-700">Total Vacancies</td>
                      <td className="p-4 text-blue-700 font-bold">1500 Posts (Regular + Backlog)</td>
                    </tr>
                    <tr className="hover:bg-slate-50/50">
                      <td className="p-4 font-semibold text-gray-700">Application Window</td>
                      <td className="p-4 text-gray-600">18 June 2026 to 08 July 2026</td>
                    </tr>
                    <tr className="hover:bg-slate-50/50">
                      <td className="p-4 font-semibold text-gray-700">Starting Basic Salary</td>
                      <td className="p-4 text-emerald-600 font-bold">₹48,480/- (JMGS-I Scale with 4 increments)</td>
                    </tr>
                    <tr className="hover:bg-slate-50/50">
                      <td className="p-4 font-semibold text-gray-700">Selection Process</td>
                      <td className="p-4 text-gray-600">Prelims, Mains, Psychometric, Group Exercises & Interview</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* 2. Category-Wise Vacancy Break-Down Table */}
            <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm" id="sbi-category-table-card">
              <div className="p-5 border-b border-gray-100 bg-indigo-50/50 flex items-center space-x-2">
                <Shield className="w-5 h-5 text-indigo-600" />
                <h3 className="text-base font-bold text-gray-900">Category-Wise Vacancy Breakdown</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm border-collapse" id="sbi-category-table">
                  <thead>
                    <tr className="bg-slate-50 text-gray-600 uppercase text-[11px] font-bold tracking-wider border-b border-gray-200">
                      <th className="p-4">Category Code</th>
                      <th className="p-4 text-center">Regular Vacancies</th>
                      <th className="p-4 text-center">Backlog Vacancies</th>
                      <th className="p-4 text-right">Total Posts</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 font-medium">
                    <tr className="hover:bg-slate-50/50">
                      <td className="p-4 font-semibold text-gray-800">Unreserved (UR / General)</td>
                      <td className="p-4 text-center text-gray-600">588</td>
                      <td className="p-4 text-center text-gray-400">0</td>
                      <td className="p-4 text-right font-bold text-gray-900">588</td>
                    </tr>
                    <tr className="hover:bg-slate-50/50">
                      <td className="p-4 font-semibold text-gray-800">Other Backward Classes (OBC)</td>
                      <td className="p-4 text-center text-gray-600">390</td>
                      <td className="p-4 text-center text-gray-400">0</td>
                      <td className="p-4 text-right font-bold text-gray-900">390</td>
                    </tr>
                    <tr className="hover:bg-slate-50/50">
                      <td className="p-4 font-semibold text-gray-800">Scheduled Caste (SC)</td>
                      <td className="p-4 text-center text-gray-600">225</td>
                      <td className="p-4 text-center text-orange-600">9</td>
                      <td className="p-4 text-right font-bold text-gray-900">234</td>
                    </tr>
                    <tr className="hover:bg-slate-50/50">
                      <td className="p-4 font-semibold text-gray-800">Scheduled Tribe (ST)</td>
                      <td className="p-4 text-center text-gray-600">112</td>
                      <td className="p-4 text-center text-orange-600">32</td>
                      <td className="p-4 text-right font-bold text-gray-900">144</td>
                    </tr>
                    <tr className="hover:bg-slate-50/50">
                      <td className="p-4 font-semibold text-gray-800">Economically Weaker Section (EWS)</td>
                      <td className="p-4 text-center text-gray-600">144</td>
                      <td className="p-4 text-center text-gray-400">0</td>
                      <td className="p-4 text-right font-bold text-gray-900">144</td>
                    </tr>
                    <tr className="bg-blue-50/30 text-blue-900">
                      <td className="p-4 font-bold">GRAND TOTAL</td>
                      <td className="p-4 text-center font-bold">1459</td>
                      <td className="p-4 text-center font-bold text-orange-600">41</td>
                      <td className="p-4 text-right font-extrabold text-blue-700">1500</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* 3. CIBIL Score & Suitability Standard Card */}
            <div className="bg-amber-50/60 rounded-2xl border border-amber-200/80 p-6 space-y-3" id="sbi-cibil-notice-card">
              <div className="flex items-center space-x-2 text-amber-800">
                <AlertCircle className="w-5 h-5 text-amber-600" />
                <h4 className="font-bold text-sm md:text-base text-amber-900">CIBIL Score & Character Requirements</h4>
              </div>
              <ul className="list-disc pl-5 text-xs md:text-sm text-amber-800 space-y-1.5 leading-relaxed font-medium">
                <li>Candidates must maintain a healthy credit history. A minimum <strong>CIBIL score of 650 or higher</strong> is mandatory at appointment.</li>
                <li>Those with defaults, outstanding written-off accounts, or adverse reports are not eligible.</li>
                <li>Verification of character, antecedent reports, and bank-specific reference checks will be conducted strictly.</li>
              </ul>
            </div>

            {/* 4. Age Relaxation Limits Table */}
            <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm" id="sbi-age-relaxation-card">
              <div className="p-5 border-b border-gray-100 bg-slate-50 flex items-center space-x-2">
                <Calendar className="w-5 h-5 text-gray-700" />
                <h3 className="text-base font-bold text-gray-900">Permissible Age Relaxations</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm border-collapse" id="sbi-age-relaxation-table">
                  <thead>
                    <tr className="bg-slate-50 text-gray-600 uppercase text-[11px] font-bold tracking-wider border-b border-gray-200">
                      <th className="p-4">Category Class</th>
                      <th className="p-4 text-right">Age Relaxation Permitted</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 font-medium text-gray-700">
                    <tr className="hover:bg-slate-50/50">
                      <td className="p-4">Scheduled Caste / Scheduled Tribe (SC / ST)</td>
                      <td className="p-4 text-right text-indigo-700 font-bold">5 Years</td>
                    </tr>
                    <tr className="hover:bg-slate-50/50">
                      <td className="p-4">Other Backward Classes - Non-Creamy Layer (OBC-NCL)</td>
                      <td className="p-4 text-right text-indigo-700 font-bold">3 Years</td>
                    </tr>
                    <tr className="hover:bg-slate-50/50">
                      <td className="p-4">Persons with Benchmark Disabilities (PwBD - SC/ST)</td>
                      <td className="p-4 text-right text-indigo-700 font-bold">15 Years</td>
                    </tr>
                    <tr className="hover:bg-slate-50/50">
                      <td className="p-4">Persons with Benchmark Disabilities (PwBD - OBC)</td>
                      <td className="p-4 text-right text-indigo-700 font-bold">13 Years</td>
                    </tr>
                    <tr className="hover:bg-slate-50/50">
                      <td className="p-4">Persons with Benchmark Disabilities (PwBD - Gen/EWS)</td>
                      <td className="p-4 text-right text-indigo-700 font-bold">10 Years</td>
                    </tr>
                    <tr className="hover:bg-slate-50/50">
                      <td className="p-4">Ex-Servicemen, Commissioned Officers (including ECOs/SSCOs)</td>
                      <td className="p-4 text-right text-indigo-700 font-bold">5 Years</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* 5. Exam Pattern Schema Section */}
            <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8 shadow-sm space-y-4" id="sbi-exam-pattern-card">
              <h3 className="text-base font-bold text-gray-900 border-l-4 border-[#1E57C3] pl-3">
                SBI PO Official Selection Exam Structure
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-slate-50 p-4 rounded-xl border border-gray-200 space-y-2">
                  <div className="font-bold text-xs uppercase text-[#1E57C3] flex items-center space-x-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Phase I: Prelims</span>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed font-medium">
                    1-Hour Online Objective Test with 100 Marks. Consists of English Language (30 Qs), Quantitative Aptitude (35 Qs), and Reasoning Ability (35 Qs). Sectional timers apply.
                  </p>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-gray-200 space-y-2">
                  <div className="font-bold text-xs uppercase text-indigo-600 flex items-center space-x-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Phase II: Mains</span>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed font-medium">
                    Objective Test (3 Hours, 200 Marks, 155 Qs) covering Data Analysis, General Banking Awareness, Reasoning & Computer. Plus a 30-Min Descriptive English Test (50 Marks).
                  </p>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-gray-200 space-y-2">
                  <div className="font-bold text-xs uppercase text-emerald-600 flex items-center space-x-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Phase III: Interview</span>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed font-medium">
                    Consists of Psychometric Testing followed by Group Exercises (20 Marks) and Personal Interview (30 Marks) to assess administrative suitability.
                  </p>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* Dynamic Selection Process & Exam Pattern Section (for all non-SBI jobs) */}
        {job.id !== 'sbi-po-2026' && (() => {
          const selectionData = (() => {
            const title = job.title;
            const cat = job.category || 'others';
            switch (cat) {
              case 'ssc':
                return {
                  title: `Staff Selection Commission (${title}) Selection Guidelines`,
                  process: [
                    "Tier-I Online Computer-Based Exam (Objective type testing aptitude & general awareness)",
                    "Tier-II Advanced Computer Exam (Core paper assessment with negative marking rules)",
                    "Mandatory Skill Test / Typing Speed Assessment (wherever post applicable)",
                    "Comprehensive Document Verification (DV) & physical fitness standard assessment"
                  ],
                  pattern: [
                    { subject: "General Intelligence & Reasoning", Qs: 25, Marks: 50, duration: "20 Mins" },
                    { subject: "Quantitative Aptitude / Math", Qs: 25, Marks: 50, duration: "20 Mins" },
                    { subject: "English Comprehension & Language", Qs: 25, Marks: 50, duration: "20 Mins" },
                    { subject: "General Awareness & Static GK", Qs: 25, Marks: 50, duration: "20 Mins" }
                  ]
                };
              case 'bank':
                return {
                  title: `Banking Cadre (${title}) Selection Scheme`,
                  process: [
                    "Phase-I: Preliminary Written Examination (Speed & Accuracy assessment)",
                    "Phase-II: Mains Descriptive + Objective Written Examination (Core financial standards)",
                    "Phase-III: Psychometric Test, Group Discussion & Board Panel Interview"
                  ],
                  pattern: [
                    { subject: "English Language Assessment", Qs: 30, Marks: 30, duration: "20 Mins" },
                    { subject: "Quantitative Aptitude (DI)", Qs: 35, Marks: 35, duration: "20 Mins" },
                    { subject: "Reasoning Ability & Aptitude", Qs: 35, Marks: 35, duration: "20 Mins" }
                  ]
                };
              case 'railway':
                return {
                  title: `RRB Railways (${title}) Selection Criteria`,
                  process: [
                    "First Stage CBT (Computer-Based Test) screening across general science/math",
                    "Second Stage CBT (Technical Trade exam evaluating trade syllabus specialization)",
                    "Physical Efficiency Test (PET) - Weight carrying and timed endurance running",
                    "Document Credentials Verification & Railway Medical Standards Fitness Board"
                  ],
                  pattern: [
                    { subject: "Mathematics & Arithmetic", Qs: 25, Marks: 25, duration: "25 Mins" },
                    { subject: "General Intelligence & Reasoning", Qs: 30, Marks: 30, duration: "25 Mins" },
                    { subject: "General Science & Technologies", Qs: 25, Marks: 25, duration: "20 Mins" },
                    { subject: "General Awareness on Current Affairs", Qs: 20, Marks: 20, duration: "20 Mins" }
                  ]
                };
              case 'defence':
                return {
                  title: `Defence Forces (${title}) Physical & Selection Guidelines`,
                  process: [
                    "National-level Written Entrance Examination (Aptitude & Static Concepts)",
                    "Physical Standards Measurement Test (PST) & Physical Endurance Test (PET)",
                    "Service Selection Board (SSB) Interview & Intelligence/Personality ratings",
                    "Detailed Medical Examination (DME) by Army/Navy/AirForce Medical Officers"
                  ],
                  pattern: [
                    { subject: "General Knowledge & GK", Qs: 40, Marks: 40, duration: "30 Mins" },
                    { subject: "Mathematics / Physics", Qs: 30, Marks: 30, duration: "30 Mins" },
                    { subject: "English Language Basics", Qs: 30, Marks: 30, duration: "30 Mins" }
                  ]
                };
              case 'upsc':
                return {
                  title: `UPSC Admin Services (${title}) Selection Scheme`,
                  process: [
                    "Civil Services (Preliminary) Examination - Paper-I (GS) & Paper-II (CSAT)",
                    "Civil Services (Mains) Written Examination (9 Papers, traditional descriptive format)",
                    "Personality Test (UPSC Board panel interview assessing leadership qualities)"
                  ],
                  pattern: [
                    { subject: "GS Paper-I (Static + Current Affairs)", Qs: 100, Marks: 200, duration: "2 Hours" },
                    { subject: "GS Paper-II (Aptitude CSAT - 33% qualifying)", Qs: 80, Marks: 200, duration: "2 Hours" }
                  ]
                };
              default:
                return {
                  title: `Official Selection Scheme & Exam Structure (${title})`,
                  process: [
                    "Written Screening Examination (Objective Multiple-Choice Questionnaire)",
                    "Skill / Practical Computer Proficiency Test (wherever post is applicable)",
                    "Final Board Personal Interview & Certificate Credentials Verification"
                  ],
                  pattern: [
                    { subject: "Reasoning & Cognitive Aptitude", Qs: 30, Marks: 30, duration: "25 Mins" },
                    { subject: "Numerical Ability & Arithmetic", Qs: 30, Marks: 30, duration: "25 Mins" },
                    { subject: "General English & Grammar", Qs: 20, Marks: 20, duration: "20 Mins" },
                    { subject: "Static GK & Local State Affairs", Qs: 20, Marks: 20, duration: "20 Mins" }
                  ]
                };
            }
          })();

          return (
            <div className="space-y-6" id="dynamic-exam-pattern-section">
              {/* Selection Process List */}
              <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8 shadow-sm space-y-4">
                <div className="flex items-center space-x-2 border-b border-gray-100 pb-3">
                  <BadgeCheck className="w-5 h-5 text-[#1E57C3]" />
                  <h3 className="text-lg font-bold text-gray-900">Selection Process Stages</h3>
                </div>
                <div className="space-y-3">
                  {selectionData.process.map((step, idx) => (
                    <div key={idx} className="flex items-start space-x-3 text-sm text-gray-600">
                      <div className="w-6 h-6 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center font-bold text-xs text-blue-600 shrink-0 mt-0.5">
                        {idx + 1}
                      </div>
                      <p className="leading-relaxed font-medium pt-0.5">{step}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Exam Pattern Table */}
              <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
                <div className="p-5 border-b border-gray-100 bg-slate-50 flex items-center space-x-2">
                  <Award className="w-5 h-5 text-indigo-600" />
                  <h3 className="text-base font-bold text-gray-900">{selectionData.title}</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm border-collapse">
                    <thead>
                      <tr className="bg-slate-50 text-gray-600 uppercase text-[11px] font-bold tracking-wider border-b border-gray-200">
                        <th className="p-4">Subject Paper Name</th>
                        <th className="p-4 text-center">No. of Questions</th>
                        <th className="p-4 text-center">Maximum Marks</th>
                        <th className="p-4 text-right">Sectional Duration</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 font-medium text-gray-700">
                      {selectionData.pattern.map((row, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/50">
                          <td className="p-4 font-semibold text-gray-800">{row.subject}</td>
                          <td className="p-4 text-center">{row.Qs} Qs</td>
                          <td className="p-4 text-center text-blue-700 font-bold">{row.Marks} Marks</td>
                          <td className="p-4 text-right text-gray-500 font-mono">{row.duration}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          );
        })()}

        {/* Useful Vital Important Links Area (Matches Requested Layout) */}
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm" id="useful-links-section">
          <div className="p-5 bg-gradient-to-r from-[#0B1528] to-[#1E57C3] text-white font-bold text-base flex justify-between items-center">
            <span>Useful Vital Important Links Area</span>
            <span className="text-xs text-emerald-400 font-mono">● Live Portal Links</span>
          </div>
          
          <div className="p-1 divide-y divide-gray-100 bg-white">
            {/* Row 1: Apply Online */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 gap-4 bg-slate-50/20">
              <span className="text-sm font-bold text-gray-900 flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
                <span>Apply Online Portal</span>
              </span>
              <a
                href={
                  job.applyLink && job.applyLink.startsWith('http') 
                    ? job.applyLink 
                    : (job.conductingBody.toLowerCase().includes('railway') || job.conductingBody.toLowerCase().includes('rrb')
                        ? 'https://rrbcdg.gov.in'
                        : job.conductingBody.toLowerCase().includes('ssc')
                        ? 'https://ssc.gov.in'
                        : job.conductingBody.toLowerCase().includes('upsc')
                        ? 'https://upsconline.nic.in'
                        : job.conductingBody.toLowerCase().includes('banking') || job.conductingBody.toLowerCase().includes('ibps')
                        ? 'https://ibps.in'
                        : job.conductingBody.toLowerCase().includes('state bank') || job.conductingBody.toLowerCase().includes('sbi')
                        ? 'https://bank.sbi/careers'
                        : job.conductingBody.toLowerCase().includes('reserve bank') || job.conductingBody.toLowerCase().includes('rbi')
                        ? 'https://opportunities.rbi.org.in'
                        : job.conductingBody.toLowerCase().includes('cbse') || job.conductingBody.toLowerCase().includes('ctet')
                        ? 'https://ctet.nic.in'
                        : 'https://ssc.gov.in')
                }
                target="_blank"
                rel="noreferrer"
                className="px-6 py-2.5 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white rounded-lg text-xs font-bold shadow-sm transition-all text-center cursor-pointer min-w-[170px]"
              >
                Click Here
              </a>
            </div>

            {/* Row 2: Official Website */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 gap-4 bg-slate-50/20">
              <span className="text-sm font-bold text-gray-900 flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-slate-700"></span>
                <span>Official Website</span>
              </span>
              <a
                href={
                  job.officialWebsite && job.officialWebsite.startsWith('http')
                    ? job.officialWebsite
                    : (job.conductingBody.toLowerCase().includes('railway') || job.conductingBody.toLowerCase().includes('rrb')
                        ? 'https://rrbcdg.gov.in'
                        : job.conductingBody.toLowerCase().includes('ssc')
                        ? 'https://ssc.gov.in'
                        : job.conductingBody.toLowerCase().includes('upsc')
                        ? 'https://upsc.gov.in'
                        : job.conductingBody.toLowerCase().includes('banking') || job.conductingBody.toLowerCase().includes('ibps')
                        ? 'https://ibps.in'
                        : job.conductingBody.toLowerCase().includes('state bank') || job.conductingBody.toLowerCase().includes('sbi')
                        ? 'https://bank.sbi/careers'
                        : job.conductingBody.toLowerCase().includes('reserve bank') || job.conductingBody.toLowerCase().includes('rbi')
                        ? 'https://opportunities.rbi.org.in'
                        : job.conductingBody.toLowerCase().includes('cbse') || job.conductingBody.toLowerCase().includes('ctet')
                        ? 'https://ctet.nic.in'
                        : 'https://ssc.gov.in')
                }
                target="_blank"
                rel="noreferrer"
                className="px-6 py-2.5 bg-slate-800 hover:bg-slate-900 text-white rounded-lg text-xs font-bold shadow-sm transition-all text-center cursor-pointer min-w-[170px]"
              >
                Click Here
              </a>
            </div>
          </div>
        </div>

        {/* Social Media Channels Section (Author's Social Icons Remain Same) */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm flex flex-col items-center justify-center gap-4" id="author-section">
          <span className="text-[10px] font-bold text-[#1E57C3] uppercase tracking-wider bg-blue-50 px-2.5 py-1 rounded-md border border-blue-100">
            Official Social Channels
          </span>
          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <a 
              href="mailto:deltasigmacarees@gmail.com" 
              className="p-2 rounded-xl bg-slate-50 hover:bg-blue-50 text-gray-500 hover:text-[#1E57C3] border border-gray-150 transition-all shadow-sm"
              title="Email Vadai Bhaskar"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a 
              href="https://www.youtube.com/@DeltaSigmaCareers" 
              target="_blank" 
              rel="noreferrer" 
              className="p-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 border border-red-100 transition-all shadow-sm"
              title="YouTube Channels"
            >
              <Youtube className="w-4 h-4" />
            </a>
            <a 
              href="https://chat.whatsapp.com/C0onunfvCkn3dIzn1tmd9k" 
              target="_blank" 
              rel="noreferrer" 
              className="p-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-600 border border-emerald-100 transition-all shadow-sm"
              title="WhatsApp Channel"
            >
              <MessageCircle className="w-4 h-4" />
            </a>
            <a 
              href="https://t.me/deltasigmacareer" 
              target="_blank" 
              rel="noreferrer" 
              className="p-2 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-600 border border-sky-100 transition-all shadow-sm"
              title="Telegram Group"
            >
              <Send className="w-4 h-4" />
            </a>
            <a 
              href="https://www.facebook.com/share/17gMTeav2U/" 
              target="_blank" 
              rel="noreferrer" 
              className="p-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-100 transition-all shadow-sm"
              title="Facebook Page"
            >
              <Facebook className="w-4 h-4" />
            </a>
            <a 
              href="https://www.instagram.com/deltasigmacareers" 
              target="_blank" 
              rel="noreferrer" 
              className="p-2 rounded-xl bg-pink-50 hover:bg-pink-100 text-pink-600 border border-pink-100 transition-all shadow-sm"
              title="Instagram Profile"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a 
              href="https://x.com/DeltaSigmaCareers" 
              target="_blank" 
              rel="noreferrer" 
              className="p-2 rounded-xl bg-slate-50 hover:bg-slate-200 text-slate-800 border border-slate-200 transition-all shadow-sm"
              title="Twitter Profile"
            >
              <Twitter className="w-4 h-4" />
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
