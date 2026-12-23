import React from 'react';
import { JobCard } from '../types';
import { Calendar, GraduationCap, ArrowRight, Landmark, Briefcase, FileText, Train, Shield, BookOpen, Settings, Info, MapPin } from 'lucide-react';

interface JobCardItemProps {
  key?: string;
  job: JobCard;
  onViewDetails: (job: JobCard) => void;
  pageType?: string;
}

export default function JobCardItem({ job, onViewDetails, pageType }: JobCardItemProps) {
  // Determine appropriate icon & colors for matching screenshot layout style
  const getCategoryTheme = (category: string) => {
    switch (category?.toLowerCase()) {
      case 'ssc':
        return {
          bg: 'bg-[#DEECFF]',
          text: 'text-[#1B56BB]',
          badgeText: 'SSC',
          icon: <Briefcase className="w-6 h-6 text-[#1A4B9F]" />
        };
      case 'bank':
        return {
          bg: 'bg-[#DEECFF]',
          text: 'text-[#1B56BB]',
          badgeText: 'BANKING',
          icon: <Landmark className="w-6 h-6 text-[#1A4B9F]" />
        };
      case 'upsc':
        return {
          bg: 'bg-[#DEECFF]',
          text: 'text-[#1B56BB]',
          badgeText: 'UPSC',
          icon: <FileText className="w-6 h-6 text-[#1A4B9F]" />
        };
      case 'railway':
        return {
          bg: 'bg-[#DEECFF]',
          text: 'text-[#1B56BB]',
          badgeText: 'RAILWAY',
          icon: <Train className="w-6 h-6 text-[#1A4B9F]" />
        };
      case 'defence':
        return {
          bg: 'bg-[#E6F4EA]',
          text: 'text-[#137333]',
          badgeText: 'DEFENCE',
          icon: <Shield className="w-6 h-6 text-[#137333]" />
        };
      case 'teaching':
        return {
          bg: 'bg-[#F1F0FF]',
          text: 'text-[#4F46E5]',
          badgeText: 'TEACHING',
          icon: <BookOpen className="w-6 h-6 text-[#4F46E5]" />
        };
      case 'engineering':
        return {
          bg: 'bg-[#FFF3E0]',
          text: 'text-[#E65100]',
          badgeText: 'ENGINEERING',
          icon: <Settings className="w-6 h-6 text-[#E65100]" />
        };
      case 'others':
        return {
          bg: 'bg-[#F1F3F4]',
          text: 'text-[#5F6368]',
          badgeText: 'OTHERS',
          icon: <Briefcase className="w-6 h-6 text-[#5F6368]" />
        };
      default:
        return {
          bg: 'bg-[#F1F3F4]',
          text: 'text-[#5F6368]',
          badgeText: 'GOVT ALERT',
          icon: <Info className="w-6 h-6 text-[#5F6368]" />
        };
    }
  };

  const theme = getCategoryTheme(job.category);

  // Dynamic styles based on page context (Home, Latest Jobs, All Jobs, or category view)
  const getCardClasses = () => {
    if (pageType === 'home') {
      return "bg-white rounded-xl border border-amber-200 hover:border-amber-500 shadow-[0_2px_6px_rgba(245,158,11,0.03)] hover:shadow-[0_6px_16px_rgba(245,158,11,0.08)] bg-gradient-to-br from-white to-amber-50/15 transition-all duration-200 p-5 md:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5";
    }
    if (pageType === 'jobs') {
      return "bg-white rounded-xl border border-blue-200 hover:border-[#1E57C3] shadow-[0_2px_6px_rgba(30,87,195,0.03)] hover:shadow-[0_6px_16px_rgba(30,87,195,0.09)] bg-gradient-to-br from-white to-blue-50/15 transition-all duration-200 p-5 md:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5";
    }
    if (pageType === 'all-jobs') {
      return "bg-white rounded-xl border border-slate-200 hover:border-slate-800 shadow-[0_1px_3px_rgba(0,0,0,0.01)] hover:shadow-[0_4px_12px_rgba(0,0,0,0.05)] transition-all duration-200 p-5 md:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5";
    }
    return "bg-white rounded-xl border border-gray-200/90 hover:border-[#1E57C3] shadow-[0_2px_4px_rgba(0,0,0,0.02)] hover:shadow-[0_4px_12px_rgba(30,87,195,0.06)] transition-all duration-200 p-5 md:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5";
  };

  return (
    <div 
      className={getCardClasses()}
      id={`job-card-${job.id}`}
    >
      {/* Visual Badge Category Panel & Thumbnail Image (matching target screenshot) */}
      <div className="flex items-center space-x-4 flex-1 min-w-0">
        <div className="flex flex-col items-center justify-center w-20 md:w-24 shrink-0">
          <div className={`w-full py-1 px-1 text-center text-[9px] md:text-[10px] font-bold tracking-tight uppercase rounded-t-md ${theme.bg} ${theme.text}`}>
            {theme.badgeText}
          </div>
          <div className="w-full h-12 md:h-16 border-x border-b border-gray-200 bg-gray-50/55 rounded-b-md flex items-center justify-center">
            {theme.icon}
          </div>
        </div>

        {/* Primary Meta Content Column */}
        <div className="flex-1 min-w-0 space-y-1.5">
          <div className="flex flex-wrap items-center gap-1.5">
            {pageType === 'home' && (
              <span className="bg-amber-100 text-amber-800 text-[9px] font-black uppercase px-2 py-0.5 rounded-full tracking-wider animate-pulse shrink-0">
                Featured Gazette
              </span>
            )}
            {pageType === 'jobs' && (
              <span className="inline-flex items-center space-x-1 bg-blue-100 text-[#1E57C3] text-[9px] font-black uppercase px-2 py-0.5 rounded-full tracking-wider shrink-0">
                <span className="w-1 h-1 rounded-full bg-blue-600 animate-ping"></span>
                <span>Latest Alert</span>
              </span>
            )}
            {pageType === 'all-jobs' && (
              <span className="bg-slate-100 text-slate-800 text-[9px] font-bold uppercase px-2 py-0.5 rounded-full tracking-wider shrink-0">
                Archive Catalog
              </span>
            )}
            <h3 className="text-lg md:text-xl font-bold text-gray-900 tracking-tight hover:text-[#1E57C3] transition-colors leading-tight inline">
              {job.title}
            </h3>
          </div>
          <p className="text-gray-500 text-xs font-semibold uppercase tracking-wider font-sans">
            {job.conductingBody}
          </p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 text-sm text-gray-600">
            <div className="flex items-center space-x-1.5 font-medium">
              <Calendar className="w-4 h-4 text-gray-400 shrink-0" />
              <span>
                Last Date: <span className="text-gray-800 font-semibold">{job.lastDate}</span>
              </span>
            </div>
            
            <div className="flex items-center space-x-1.5 font-medium sm:border-l sm:border-gray-200 sm:pl-4">
              <GraduationCap className="w-4 h-4 text-gray-400 shrink-0" />
              <span className="text-gray-700">{job.qualification}</span>
            </div>

            {job.salary && (
              <div className="flex items-center sm:border-l sm:border-gray-200 sm:pl-4">
                <span className="bg-emerald-50 text-emerald-700 border border-emerald-200/50 rounded-md px-2.5 py-0.5 text-xs font-bold tracking-wide">
                  Salary: {job.salary}
                </span>
              </div>
            )}

            {job.state && (
              <div className="flex items-center space-x-1 bg-blue-50 text-blue-700 border border-blue-200/50 rounded-md px-2.5 py-0.5 text-xs font-bold">
                <MapPin className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                <span>State: {job.state}</span>
              </div>
            )}

            {job.year && (
              <div className="flex items-center space-x-1 bg-amber-50 text-amber-800 border border-amber-200/50 rounded-md px-2.5 py-0.5 text-xs font-bold">
                <span>Year: {job.year}</span>
              </div>
            )}

            {job.postedDate && (
              <div className="flex items-center space-x-1 bg-indigo-50 text-indigo-800 border border-indigo-200/50 rounded-md px-2.5 py-0.5 text-xs font-bold">
                <span>Posted on: {job.postedDate}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* View Details Call To Action (match target layout) */}
      <div className="shrink-0 flex items-center self-end md:self-auto">
        <button
          type="button"
          id={`view-details-${job.id}`}
          onClick={() => onViewDetails(job)}
          className="w-full md:w-auto px-6 py-3 rounded-lg bg-[#0F172A] hover:bg-[#1E293B] text-white font-semibold text-sm tracking-wide shadow-sm hover:shadow-md transition-all duration-150 flex items-center justify-center space-x-2 border border-slate-800 group cursor-pointer"
        >
          <span>View Details</span>
          <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
        </button>
      </div>
    </div>
  );
}
