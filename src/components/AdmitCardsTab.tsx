import React from 'react';
import { AdmitCard } from '../types';
import { Calendar, Download, ExternalLink, ClipboardList, Clock } from 'lucide-react';

interface AdmitCardsTabProps {
  cards: AdmitCard[];
  onDownloadSimulate: (notifTitle: string) => void;
}

export default function AdmitCardsTab({ cards, onDownloadSimulate }: AdmitCardsTabProps) {
  return (
    <div className="bg-slate-50 min-h-screen py-8 px-4" id="admit-cards-container">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Banner */}
        <div className="bg-gradient-to-r from-blue-800 to-indigo-900 rounded-2xl p-6 text-white shadow-md">
          <h1 className="text-xl md:text-2xl font-bold flex items-center space-x-2">
            <ClipboardList className="w-6.5 h-6.5 text-blue-300" />
            <span>Latest Released Admit Cards & Exam Schedules</span>
          </h1>
          <p className="text-blue-100/80 text-xs md:text-sm mt-1">
            Check exam assessment dates, click on download triggers, and retrieve your credential sheets to enter corresponding secure examination halls.
          </p>
        </div>

        {/* Dynamic Card Grids */}
        <div className="grid grid-cols-1 gap-4">
          {cards.map((card) => {
            return (
              <div 
                key={card.id}
                className="bg-white border border-gray-200 rounded-xl p-5 hover:border-blue-600 hover:shadow-md transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center space-x-2">
                    <span className="bg-blue-100 text-blue-800 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full">
                      {card.organization || 'General Entrance'}
                    </span>
                    <span className="text-gray-400 text-xs font-semibold">• Exam schedule</span>
                  </div>
                  <h3 className="text-base md:text-lg font-bold text-gray-900 hover:text-[#1E57C3] cursor-pointer">
                    {card.title}
                  </h3>
                  
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-gray-500 font-medium pt-1">
                    <span className="flex items-center space-x-1 font-mono">
                      <Clock className="w-3.5 h-3.5 mr-0.5 text-gray-400" />
                      <span>Release Date: {card.releaseDate}</span>
                    </span>
                    <span className="flex items-center space-x-1 font-mono">
                      <Calendar className="w-3.5 h-3.5 mr-0.5 text-gray-400" />
                      <span>Exam Date: <strong className="text-slate-700">{card.examDate}</strong></span>
                    </span>
                  </div>
                </div>

                {/* Download CTA Action */}
                <button
                  type="button"
                  id={`download-admit-${card.id}`}
                  onClick={() => {
                    const normalized = (card.organization || '').toLowerCase();
                    let url = 'https://www.india.gov.in/my-government/documents/notifications';
                    if (normalized.includes('upsc') || normalized.includes('union public')) {
                      url = 'https://www.upsc.gov.in/examinations/admit-cards';
                    } else if (normalized.includes('ssc') || normalized.includes('staff selection')) {
                      url = 'https://ssc.gov.in/';
                    } else if (normalized.includes('rrb') || normalized.includes('railway')) {
                      url = 'https://www.rrcb.gov.in/';
                    } else if (normalized.includes('cbse') || normalized.includes('ctet')) {
                      url = 'https://cbseit.in/cbse/2024/ctet/admitcard/';
                    }
                    window.open(url, '_blank', 'noopener,noreferrer');
                  }}
                  className="px-5 py-2.5 rounded-lg border border-slate-300 hover:border-slate-800 text-slate-800 bg-white hover:bg-slate-50 font-bold text-xs tracking-wider uppercase transition-all shrink-0 flex items-center justify-center space-x-1.5 cursor-pointer"
                >
                  <Download className="w-4 h-4 text-slate-500" />
                  <span>Click Here ↗</span>
                </button>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
