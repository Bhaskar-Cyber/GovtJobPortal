import React from 'react';
import { ExamResult } from '../types';
import { Award, FileText, CheckCircle2, ChevronRight, Activity } from 'lucide-react';

interface ResultsTabProps {
  results: ExamResult[];
  onViewResultSimulate: (resTitle: string) => void;
}

export default function ResultsTab({ results, onViewResultSimulate }: ResultsTabProps) {
  return (
    <div className="bg-slate-50 min-h-screen py-8 px-4" id="exam-results-container">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Module Banner banner */}
        <div className="bg-gradient-to-r from-indigo-950 to-slate-900 rounded-2xl p-6 text-white shadow-md">
          <h1 className="text-xl md:text-2xl font-bold flex items-center space-x-2">
            <Award className="w-6.5 h-6.5 text-[#00FF87]" />
            <span>Declared Exam Results & Score Cutoff Marks</span>
          </h1>
          <p className="text-slate-300 text-xs md:text-sm mt-1">
            Access final selection merit rankings rosters, score criteria benchmarks, and download corresponding declared eligibility PDF announcements.
          </p>
        </div>

        {/* Results List grids */}
        <div className="grid grid-cols-1 gap-4">
          {results.map((res) => {
            return (
              <div 
                key={res.id}
                className="bg-white border border-gray-200 rounded-xl p-6 hover:border-indigo-600 transition-all shadow-[0_1px_2px_rgba(0,0,0,0.01)] hover:shadow-md flex flex-col md:flex-row md:items-center justify-between gap-5"
              >
                <div className="space-y-2 flex-1">
                  <div className="flex items-center space-x-2 text-xs">
                    <span className="bg-emerald-50 text-emerald-700 border border-emerald-100 px-2.5 py-0.5 rounded-full font-bold">
                      DECLARED ON: {res.declareDate}
                    </span>
                    <span className="text-gray-400 font-semibold uppercase">{res.organization}</span>
                  </div>

                  <h3 className="text-base md:text-lg font-bold text-gray-900">
                    {res.title}
                  </h3>

                  {/* Cutoff panel details */}
                  <div className="bg-slate-50 border border-slate-100 p-3 rounded-lg text-xs leading-relaxed text-gray-600 font-medium">
                    <span className="font-bold text-slate-800 block mb-0.5 uppercase tracking-wide">Eligibility Benchmark / Cut-off Info:</span>
                    <span>{res.cutOffInfo}</span>
                  </div>
                </div>

                {/* View result button actions */}
                <button
                  type="button"
                  id={`view-result-${res.id}`}
                  onClick={() => {
                    const normalized = (res.organization || '').toLowerCase();
                    let url = 'https://www.india.gov.in/my-government/documents/notifications';
                    if (normalized.includes('upsc') || normalized.includes('union public')) {
                      url = 'https://www.upsc.gov.in/exams-related-info/written-results';
                    } else if (normalized.includes('ssc') || normalized.includes('staff selection')) {
                      url = 'https://ssc.gov.in/';
                    } else if (normalized.includes('rrb') || normalized.includes('railway')) {
                      url = 'https://www.rrcb.gov.in/';
                    } else if (normalized.includes('cbse') || normalized.includes('ctet')) {
                      url = 'https://results.cbse.nic.in/';
                    }
                    window.open(url, '_blank', 'noopener,noreferrer');
                  }}
                  className="px-5 py-2.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 border border-indigo-100 text-indigo-700 font-bold text-xs tracking-wider uppercase transition-all shrink-0 flex items-center justify-center space-x-1 cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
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
