import React from 'react';
import { Menu, X, Search, Sparkles, Sun, Moon, Bell } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  onOpenRegister: () => void;
}

export default function Header({ activeTab, setActiveTab, searchQuery, setSearchQuery, isDarkMode, toggleDarkMode, onOpenRegister }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const tabs = [
    { id: 'home', label: 'Home' },
    { id: 'jobs', label: 'Latest Jobs' },
    { id: 'all-jobs', label: 'All Jobs' },
    { id: 'ai-recommended', label: 'AI Recommended Jobs', isAi: true },
    { id: 'bank', label: 'Bank' },
    { id: 'ssc', label: 'SSC' },
    { id: 'railway', label: 'Railway' },
    { id: 'defence', label: 'Defence' },
    { id: 'upsc', label: 'UPSC' },
    { id: 'teaching', label: 'Teaching' },
    { id: 'engineering', label: 'Engineering' },
    { id: 'admits', label: 'Admit Cards' },
    { id: 'results', label: 'Results' },
    { id: 'others', label: 'Others' },
    { id: 'support', label: 'Contact' }
  ];

  return (
    <header className="w-full bg-[#0B1528] text-white shadow-md">
      {/* Top bar: Brand details and Global Search Bar */}
      <div className="max-w-7xl mx-auto px-4 py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-gray-800">
        <div className="flex items-center justify-between w-full sm:w-auto">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('home')}>
            {/* Delta Sigma Logo styling as in screenshot */}
            <div className="w-10 h-10 bg-[#0E6CFF] rounded flex items-center justify-center font-bold text-lg text-white shadow-inner relative overflow-hidden border border-white/20 shrink-0">
              <span className="relative z-10 text-white font-serif italic font-black text-xl">Δ</span>
              {/* Background design elements */}
              <div className="absolute top-0 right-0 w-3 h-3 bg-yellow-400 rounded-full blur-[1px] transform translate-x-1/3 -translate-y-1/3"></div>
              <div className="absolute -bottom-1 -left-1 w-5 h-5 bg-[#00FF87] rounded-full filter opacity-40"></div>
            </div>
            <div>
              <h1 className="text-sm md:text-lg font-black tracking-tight text-white font-sans flex flex-col leading-tight">
                <span>An Intelligent Job Recommendation System</span>
                <span className="text-[10px] md:text-xs text-blue-400 font-bold font-mono tracking-wide uppercase">Using Machine Learning Techniques</span>
              </h1>
              <p className="text-[9px] text-gray-400 tracking-wider uppercase font-mono mt-0.5">Government Job Alerts & Matcher Portal</p>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="flex sm:hidden">
            <button 
              type="button"
              id="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
              className="p-1.5 text-gray-400 hover:text-white rounded hover:bg-gray-800"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Global Workable Search Bar & Dark Mode Toggle - Top Right placement with Premium Glowing Border */}
        <div className="flex items-center gap-3 w-full sm:w-auto">
          {/* Register for Alerts button with icon and text, before search bar */}
          <button
            type="button"
            onClick={onOpenRegister}
            className="flex items-center space-x-1.5 px-3 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-extrabold text-[10px] md:text-xs uppercase tracking-wider transition-all shadow-md shrink-0 cursor-pointer animate-pulse min-h-[38px]"
            title="Register for Alerts"
            id="header-register-before-search-btn"
          >
            <Bell className="w-3.5 h-3.5 text-white shrink-0" />
            <span>Register Alerts</span>
          </button>

          <div className="w-full sm:w-72 md:w-80 relative ai-glow-border shadow-sm">
            <div className="ai-glow-border-dark-inner px-3.5 py-1.5 flex items-center">
              <Search className="w-4 h-4 text-indigo-400 shrink-0 mr-2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  // Switch to jobs listing context if they start typing and they are not on results or admits tabs
                  if (!['results', 'admits', 'ai-recommended', 'all-jobs'].includes(activeTab) && activeTab !== 'jobs') {
                    setActiveTab('jobs');
                  }
                }}
                placeholder="Search jobs, qualifications..."
                className="w-full bg-transparent border-none text-white text-xs md:text-sm outline-none placeholder-slate-500 font-semibold"
              />
              {searchQuery && (
                <button 
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="text-[10px] text-slate-400 hover:text-white font-bold ml-1.5 px-1 bg-slate-800 rounded"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Workable Theme Mode Switcher */}
          <button
            type="button"
            onClick={toggleDarkMode}
            className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-yellow-400 hover:text-white transition-all shadow-sm shrink-0 cursor-pointer flex items-center justify-center hover:bg-slate-800 hover:border-slate-700 min-w-[38px] h-[38px]"
            title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {isDarkMode ? (
              <Sun className="w-4.5 h-4.5 text-amber-400 animate-pulse" />
            ) : (
              <Moon className="w-4.5 h-4.5 text-indigo-300" />
            )}
          </button>
        </div>
      </div>

      {/* Ribbon Navigation Bar matching screenshot style */}
      <div className="w-full bg-[#FAFBFD] border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 overflow-x-auto scrollbar-none py-1.5">
          {/* Desktop Nav Tabs */}
          <nav className="flex items-center space-x-1 whitespace-nowrap">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id || 
                (tab.id === 'jobs' && ['ssc', 'bank', 'railway', 'defence', 'upsc', 'teaching', 'engineering', 'others'].includes(activeTab) && activeTab !== 'ai-recommended' && activeTab !== 'all-jobs');
              
              if (tab.isAi) {
                return (
                  <button
                    key={tab.id}
                    type="button"
                    id={`nav-tab-${tab.id}`}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3 py-1.5 rounded-md text-xs font-bold uppercase tracking-wide transition-all duration-150 cursor-pointer flex items-center space-x-1 ${
                      activeTab === 'ai-recommended'
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'bg-indigo-50 border border-indigo-100 text-indigo-700 hover:bg-indigo-100'
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5 animate-pulse shrink-0" />
                    <span>{tab.label}</span>
                  </button>
                );
              }

              return (
                <button
                  key={tab.id}
                  type="button"
                  id={`nav-tab-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold uppercase tracking-wide transition-all duration-150 cursor-pointer ${
                    isActive
                      ? 'bg-black text-white shadow-sm'
                      : 'text-gray-600 hover:text-black hover:bg-gray-100'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
            {/* Removed ribbon register button as requested */}
          </nav>
        </div>
      </div>

      {/* Mobile Nav Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0A111F] px-4 py-4 space-y-3 border-b border-gray-800">
          {/* Mobile Direct Register Header Banner */}
          <button
            type="button"
            onClick={() => {
              onOpenRegister();
              setMobileMenuOpen(false);
            }}
            className="w-full py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white rounded text-xs font-black uppercase tracking-wider transition-all cursor-pointer text-center animate-pulse flex items-center justify-center space-x-1.5 shadow-md"
          >
            <span>📝 Register for Job Alerts</span>
          </button>

          <div className="grid grid-cols-2 gap-2 text-center">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              if (tab.isAi) {
                return (
                  <button
                    key={tab.id}
                    type="button"
                    id={`mobile-tab-${tab.id}`}
                    onClick={() => {
                      setActiveTab(tab.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`py-2 px-3 rounded text-xs tracking-wide uppercase transition-all font-bold flex items-center justify-center space-x-1 col-span-2 ${
                      isActive
                        ? 'bg-indigo-600 text-white'
                        : 'text-indigo-300 bg-indigo-950 border border-indigo-800 hover:bg-indigo-900'
                    }`}
                  >
                    <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                    <span>{tab.label}</span>
                  </button>
                );
              }
              return (
                <button
                  key={tab.id}
                  type="button"
                  id={`mobile-tab-${tab.id}`}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`py-2 px-3 rounded text-xs tracking-wide uppercase transition-all font-medium ${
                    isActive
                      ? 'bg-[#1E57C3] text-white'
                      : 'text-gray-300 bg-gray-900 border border-gray-800 hover:bg-gray-800'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
