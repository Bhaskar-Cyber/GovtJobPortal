import React from 'react';
import { 
  Briefcase, 
  Globe, 
  Sparkles, 
  Landmark, 
  Award, 
  BadgeCheck, 
  Shield, 
  BookOpen, 
  Cpu, 
  FileText, 
  CheckCircle2, 
  HelpCircle, 
  Users, 
  MapPin, 
  Bell, 
  ChevronRight, 
  Database,
  ArrowRight
} from 'lucide-react';
import { JobCard } from '../types';

interface HomeDashboardProps {
  onSelectTab: (tabId: string) => void;
  onOpenRegister: () => void;
  totalJobsCount: number;
  totalAdmitsCount: number;
  totalResultsCount: number;
  jobs?: JobCard[];
}

export default function HomeDashboard({ 
  onSelectTab, 
  onOpenRegister, 
  totalJobsCount, 
  totalAdmitsCount, 
  totalResultsCount,
  jobs = []
}: HomeDashboardProps) {

  // Square dashboard portal category items
  const portals = [
    { 
      id: 'jobs', 
      label: 'Latest Jobs', 
      desc: 'Recently posted active bulletins', 
      count: 'Active', 
      icon: Briefcase, 
      color: 'text-blue-500 bg-blue-500/10 border-blue-500/20 hover:border-blue-500/40', 
      gradient: 'from-blue-600 to-indigo-600' 
    },
    { 
      id: 'all-jobs', 
      label: 'All Active Jobs', 
      desc: 'Browse entire directory database', 
      count: 'Verified', 
      icon: Globe, 
      color: 'text-slate-600 bg-slate-500/10 border-slate-500/20 hover:border-slate-500/40', 
      gradient: 'from-slate-600 to-slate-800' 
    },
    { 
      id: 'ai-recommended', 
      label: 'AI Recommended', 
      desc: 'Smart custom fit matches', 
      count: 'Smart', 
      icon: Sparkles, 
      color: 'text-violet-500 bg-violet-500/10 border-violet-500/20 hover:border-violet-500/40', 
      gradient: 'from-violet-500 to-purple-600' 
    },
    { 
      id: 'upsc', 
      label: 'UPSC Exams', 
      desc: 'IAS, IPS, Forest & Central Services', 
      count: 'Direct', 
      icon: Landmark, 
      color: 'text-amber-500 bg-amber-500/10 border-amber-500/20 hover:border-amber-500/40', 
      gradient: 'from-amber-600 to-orange-700' 
    },
    { 
      id: 'ssc', 
      label: 'SSC Boards', 
      desc: 'CGL, CHSL, MTS & JE Alerts', 
      count: 'Popular', 
      icon: Award, 
      color: 'text-sky-500 bg-sky-500/10 border-sky-500/20 hover:border-sky-500/40', 
      gradient: 'from-sky-500 to-blue-600' 
    },
    { 
      id: 'bank', 
      label: 'Banking Sector', 
      desc: 'SBI, IBPS, RBI & Gramin Officers', 
      count: 'Live', 
      icon: BadgeCheck, 
      color: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20 hover:border-emerald-500/40', 
      gradient: 'from-emerald-500 to-teal-600' 
    },
    { 
      id: 'defence', 
      label: 'Defence & Police', 
      desc: 'NDA, CDS, Paramilitary, Navy & Army', 
      count: 'Active', 
      icon: Shield, 
      color: 'text-[#E31E24] bg-red-500/10 border-red-500/20 hover:border-red-500/40', 
      gradient: 'from-red-600 to-stone-800' 
    },
    { 
      id: 'teaching', 
      label: 'Teaching Jobs', 
      desc: 'CTET, State TET & PRT/TGT/PGT', 
      count: 'State/Nat', 
      icon: BookOpen, 
      color: 'text-pink-500 bg-pink-500/10 border-pink-500/20 hover:border-pink-500/40', 
      gradient: 'from-pink-500 to-rose-600' 
    },
    { 
      id: 'engineering', 
      label: 'Technical & PSU', 
      desc: 'GATE, ISRO, DRDO & State JE/AE', 
      count: 'Core', 
      icon: Cpu, 
      color: 'text-cyan-500 bg-cyan-500/10 border-cyan-500/20 hover:border-cyan-500/40', 
      gradient: 'from-cyan-500 to-teal-600' 
    },
    { 
      id: 'admits', 
      label: 'Admit Cards', 
      desc: 'Get live hall tickets & call letters', 
      count: 'Updates', 
      icon: FileText, 
      color: 'text-indigo-500 bg-indigo-500/10 border-indigo-500/20 hover:border-indigo-500/40', 
      gradient: 'from-indigo-500 to-blue-600' 
    },
    { 
      id: 'results', 
      label: 'Declared Results', 
      desc: 'Access direct marks & cutoffs', 
      count: 'Latest', 
      icon: CheckCircle2, 
      color: 'text-green-500 bg-green-500/10 border-green-500/20 hover:border-green-500/40', 
      gradient: 'from-emerald-600 to-green-700' 
    },
    { 
      id: 'support', 
      label: 'Contact Support', 
      desc: 'Submit queries & ticketing support', 
      count: '24/7', 
      icon: HelpCircle, 
      color: 'text-gray-500 bg-gray-500/10 border-gray-500/20 hover:border-gray-500/40', 
      gradient: 'from-gray-500 to-slate-600' 
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-10" id="home-dashboard-container">
      {/* Hero Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0B1528] via-[#15233E] to-[#1E57C3] p-8 md:p-10 text-white border border-slate-800 shadow-xl">
        <div className="absolute inset-0 opacity-15 mix-blend-overlay pointer-events-none bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-400 via-indigo-900 to-slate-900"></div>
        <div className="relative z-10 space-y-4 max-w-3xl">
          <span className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 rounded-full text-[9px] font-black tracking-widest uppercase">
            <Bell className="w-3 h-3 animate-bounce" />
            <span>Interactive Careers Platform</span>
          </span>
          <h1 className="text-xl md:text-3xl font-black tracking-tight leading-tight">
            An Intelligent Job Recommendation <br />
            <span className="bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">System Using ML Techniques</span>
          </h1>
          <p className="text-xs text-slate-300 font-medium">
            Browse verified, real-time central and state job notification registries. Instantly access official PDFs, admit cards, and results synchronized live with our secure databases.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <button
              type="button"
              onClick={() => onSelectTab('jobs')}
              className="px-5 py-2.5 bg-gradient-to-r from-[#1E57C3] to-blue-600 hover:from-blue-600 hover:to-indigo-600 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer flex items-center justify-center space-x-2 shadow-lg shadow-blue-600/20"
            >
              <span>Explore Latest Jobs</span>
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onOpenRegister}
              className="px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer flex items-center justify-center space-x-2 shadow-lg shadow-emerald-500/20"
            >
              <Users className="w-4 h-4 shrink-0" />
              <span>Register for Alerts (Database Synced)</span>
            </button>
          </div>
        </div>

        {/* Floating Quick Stats on Right */}
        <div className="hidden lg:grid grid-cols-2 gap-3 absolute top-1/2 right-12 transform -translate-y-1/2 w-80 z-10">
          <div className="bg-slate-900/60 backdrop-blur-md p-3.5 rounded-2xl border border-slate-800">
            <p className="text-[9px] uppercase font-bold text-slate-400 tracking-wider">Active Jobs</p>
            <p className="text-xl font-black text-blue-400 mt-1">{totalJobsCount} Live</p>
          </div>
          <div className="bg-slate-900/60 backdrop-blur-md p-3.5 rounded-2xl border border-slate-800">
            <p className="text-[9px] uppercase font-bold text-slate-400 tracking-wider">Hall Tickets</p>
            <p className="text-xl font-black text-amber-400 mt-1">{totalAdmitsCount} Live</p>
          </div>
          <div className="bg-slate-900/60 backdrop-blur-md p-3.5 rounded-2xl border border-slate-800">
            <p className="text-[9px] uppercase font-bold text-slate-400 tracking-wider">Exam Results</p>
            <p className="text-xl font-black text-emerald-400 mt-1">{totalResultsCount} Active</p>
          </div>
          <div className="bg-slate-900/60 backdrop-blur-md p-3.5 rounded-2xl border border-slate-800">
            <p className="text-[9px] uppercase font-bold text-slate-400 tracking-wider">System Sync</p>
            <p className="text-xl font-black text-indigo-400 mt-1">100% Real</p>
          </div>
        </div>
      </div>

      {/* Main Square Icons Bento Grid (Bespoke Layout) */}
      <div className="space-y-4">
        <div>
          <h2 className="text-lg md:text-xl font-black text-slate-900 tracking-tight uppercase">
            Explore Dedicated Career Portals
          </h2>
          <p className="text-xs text-slate-500">
            Click any portal category square card below to immediately load specific listings and notification services.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {portals.map((portal) => {
            const IconComp = portal.icon;
            return (
              <button
                key={portal.id}
                type="button"
                id={`portal-square-${portal.id}`}
                onClick={() => {
                  onSelectTab(portal.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`flex flex-col items-center justify-between p-5 rounded-2xl border text-center transition-all duration-200 cursor-pointer min-h-[170px] ${portal.color} hover:shadow-md group`}
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center border border-slate-200 bg-white group-hover:scale-110 transition-transform shadow-sm">
                  <IconComp className="w-6 h-6" />
                </div>
                
                <div className="space-y-1 mt-3">
                  <p className="text-xs font-extrabold text-slate-800 tracking-wide uppercase group-hover:text-black">
                    {portal.label}
                  </p>
                  <p className="text-[10px] text-slate-400 leading-normal line-clamp-2 px-1">
                    {portal.desc}
                  </p>
                </div>

                <div className="mt-2.5">
                  <span className="inline-block px-2.5 py-0.5 bg-slate-100 rounded-full text-[9px] font-black text-slate-600 uppercase">
                    {portal.count}
                  </span>
                </div>
              </button>
            );
          })}

          {/* Unified Alerts Registration Card (Highly Interactive Square) */}
          <button
            type="button"
            id="portal-square-register"
            onClick={onOpenRegister}
            className="flex flex-col items-center justify-between p-5 rounded-2xl border border-emerald-500/30 bg-gradient-to-b from-emerald-50/80 to-emerald-100/30 hover:border-emerald-500/60 text-center transition-all duration-200 cursor-pointer min-h-[170px] col-span-2 group hover:shadow-md"
          >
            <div className="w-12 h-12 rounded-xl flex items-center justify-center border border-emerald-300 bg-emerald-500 text-white group-hover:scale-110 transition-transform shadow-md animate-pulse">
              <Users className="w-6 h-6" />
            </div>

            <div className="space-y-1 mt-3">
              <p className="text-sm font-black text-emerald-900 tracking-wide uppercase">
                Register for Live Alerts
              </p>
              <p className="text-[11px] text-emerald-700 leading-normal line-clamp-2 px-2 font-medium">
                Store registration directly in database. Name, Email, State & Live sync.
              </p>
            </div>

            <div className="mt-2.5 flex items-center space-x-1 font-bold text-[10px] text-emerald-600 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              <span>Sync Now</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
