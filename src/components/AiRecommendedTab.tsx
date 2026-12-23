import React, { useState } from 'react';
import { JobCard } from '../types';
import { Brain, Sparkles, GitBranch, ArrowRight, CheckCircle, HelpCircle, Briefcase, FileText, Terminal } from 'lucide-react';

interface AiRecommendedTabProps {
  jobs: JobCard[];
  onViewDetails: (job: JobCard) => void;
}

export default function AiRecommendedTab({ jobs, onViewDetails }: AiRecommendedTabProps) {
  // Input states
  const [candidateName, setCandidateName] = useState('');
  const [qualification, setQualification] = useState('Degree');
  const [resumeText, setResumeText] = useState('I am looking for a challenging career. I have good knowledge of coding, general knowledge, logical reasoning, and basic mathematics. I prefer technical engineering profiles or government officer posts.');
  const [categoryPreference, setCategoryPreference] = useState('All');
  
  // Results states
  const [analysisActive, setAnalysisActive] = useState(true);
  const [recommendations, setRecommendations] = useState<{ job: JobCard; score: number; matchReason: string }[]>([]);
  const [decisionTreePath, setDecisionTreePath] = useState<string[]>([]);
  const [nlpKeywordsExtracted, setNlpKeywordsExtracted] = useState<string[]>([]);

  // Simple clean local NLP and Decision Tree matching logic
  const handleRunAiAnalysis = () => {
    if (!resumeText.trim()) {
      alert("Please enter some skills or bio text for NLP analysis.");
      return;
    }

    setAnalysisActive(true);

    // 1. NLP Keyword extraction and scoring
    const textLower = resumeText.toLowerCase();
    
    // Define vocational keyword lists
    const keywordMap: Record<string, string[]> = {
      railway: ['railway', 'train', 'track', 'pointsman', 'loco', 'rrb', 'station', 'maintenance'],
      ssc: ['ssc', 'cgl', 'chsl', 'clerk', 'commission', 'inspector', 'auditor', 'excise', 'income tax'],
      bank: ['bank', 'banking', 'clerk', 'po', 'probationary', 'ibps', 'sbi', 'finance', 'accounting', 'rbi'],
      upsc: ['upsc', 'cse', 'civil', 'administrative', 'collector', 'ias', 'ips', 'state psc', 'pcs'],
      defence: ['army', 'navy', 'air force', 'afcat', 'nda', 'cds', 'lieutenant', 'flying', 'defence', 'soldier'],
      teaching: ['teacher', 'teaching', 'school', 'ctet', 'kvs', 'b.ed', 'primary', 'education', 'secondary'],
      engineering: ['engineer', 'engineering', 'civil engineer', 'mechanical', 'electrical', 'b.tech', 'diploma', 'gate', 'isro', 'barc', 'scientific']
    };

    const foundKeywords: string[] = [];
    const categoryScores: Record<string, number> = {
      railway: 0,
      ssc: 0,
      bank: 0,
      upsc: 0,
      defence: 0,
      teaching: 0,
      engineering: 0
    };

    // Calculate score based on frequencies
    Object.keys(keywordMap).forEach(cat => {
      keywordMap[cat].forEach(word => {
        const regex = new RegExp(`\\b${word}\\b|${word}`, 'gi');
        const matches = textLower.match(regex);
        if (matches) {
          categoryScores[cat] += matches.length * 15; // weight
          if (!foundKeywords.includes(word)) {
            foundKeywords.push(word);
          }
        }
      });
    });

    // Add extra weight for preferred category
    if (categoryPreference !== 'All') {
      const preferredCat = categoryPreference.toLowerCase();
      if (categoryScores[preferredCat] !== undefined) {
        categoryScores[preferredCat] += 50;
      }
    }

    setNlpKeywordsExtracted(foundKeywords.slice(0, 8));

    // 2. Decision Tree Traversal Logic
    const pathSteps: string[] = [];
    pathSteps.push("Root Node [Evaluate Academic Credentials]");

    let recommendedBranch = "general";
    
    // Evaluate Education level node
    if (qualification === '10th') {
      pathSteps.push("→ Branch: Matriculation / 10th (Class 10)");
      pathSteps.push("→ Node [Level 1 Entry Level Screening]");
      recommendedBranch = "railway";
    } else if (qualification === '12th') {
      pathSteps.push("→ Branch: Intermediate / 12th (Class 12)");
      pathSteps.push("→ Node [General Office Assistance & Desk Clerical Screening]");
      // Decide based on NLP scores
      if (categoryScores.railway > categoryScores.ssc) {
        recommendedBranch = "railway";
      } else {
        recommendedBranch = "ssc";
      }
    } else if (qualification === 'Engineering' || qualification === 'B.Tech' || qualification === 'Diploma') {
      pathSteps.push("→ Branch: Engineering Degree / Diploma");
      pathSteps.push("→ Node [Technical and Research Command Assessment]");
      recommendedBranch = "engineering";
    } else if (qualification === 'B.Ed') {
      pathSteps.push("→ Branch: B.Ed / Teaching Degree");
      pathSteps.push("→ Node [National Teacher Standard certification]");
      recommendedBranch = "teaching";
    } else if (qualification === 'PG') {
      pathSteps.push("→ Branch: Post Graduate (PG / Master's Degree)");
      pathSteps.push("→ Node [Advanced Research & Specialization Evaluation]");
      const sortedCats = Object.entries(categoryScores).sort((a, b) => b[1] - a[1]);
      const topCat = sortedCats[0][0];
      if (topCat === 'teaching' || topCat === 'upsc' || topCat === 'bank') {
        recommendedBranch = topCat;
      } else {
        recommendedBranch = "upsc";
      }
    } else if (qualification === 'PhD') {
      pathSteps.push("→ Branch: PhD / Doctorate Research");
      pathSteps.push("→ Node [Elite Academic & High Level Thinktank Screening]");
      recommendedBranch = "upsc";
    } else {
      // General Graduate Degree
      pathSteps.push("→ Branch: Bachelor Graduate Degree (Non-Technical)");
      pathSteps.push("→ Node [Evaluate Analytical & Executive Scoring]");
      
      // Determine highest scoring category from NLP
      const sortedCats = Object.entries(categoryScores).sort((a, b) => b[1] - a[1]);
      const topCat = sortedCats[0][0];

      if (topCat === 'bank' || categoryScores.bank > 20) {
        pathSteps.push("→ Node Check: Financial keyword match found");
        recommendedBranch = "bank";
      } else if (topCat === 'defence' || categoryScores.defence > 15) {
        pathSteps.push("→ Node Check: Active services physical query match found");
        recommendedBranch = "defence";
      } else if (topCat === 'upsc' || categoryScores.upsc > 20) {
        pathSteps.push("→ Node Check: Elite Civil Service criteria match found");
        recommendedBranch = "upsc";
      } else {
        pathSteps.push("→ Node Check: Standard administrative criteria match found");
        recommendedBranch = "ssc";
      }
    }

    // Helper function to check if candidate's qualification is suitable for the job
    const isEducationSuitable = (candidate: string, jobQual: string): boolean => {
      const c = candidate.toLowerCase();
      const j = (jobQual || '').toLowerCase();
      
      if (c === '10th') {
        return j.includes('10th') || j.includes('matric') || j.includes('high school') || j.includes('ssc');
      }
      if (c === '12th') {
        return j.includes('12th') || j.includes('10th') || j.includes('matric') || j.includes('intermediate') || j.includes('10+2') || j.includes('hsc') || j.includes('high school');
      }
      if (c === 'degree') {
        const isTech = j.includes('b.tech') || j.includes('b.e.') || j.includes('engineering') || j.includes('diploma');
        const isTeaching = j.includes('b.ed') || j.includes('teaching');
        const isAdvanced = j.includes('phd') || j.includes('ph.d') || j.includes('post graduate') || j.includes('master');
        if (isTech || isTeaching || isAdvanced) {
          return false;
        }
        return j.includes('grad') || j.includes('bachelor') || j.includes('degree') || j.includes('12th') || j.includes('10th') || j.includes('matric') || j.includes('intermediate');
      }
      if (c === 'engineering') {
        return j.includes('engineer') || j.includes('b.tech') || j.includes('b.e') || j.includes('diploma') || j.includes('grad') || j.includes('degree') || j.includes('bachelor') || j.includes('12th') || j.includes('10th');
      }
      if (c === 'b.ed') {
        return j.includes('b.ed') || j.includes('teach') || j.includes('tet') || j.includes('ctet') || j.includes('grad') || j.includes('degree') || j.includes('bachelor') || j.includes('12th') || j.includes('10th');
      }
      if (c === 'pg') {
        return !j.includes('phd') && !j.includes('ph.d');
      }
      if (c === 'phd') {
        return true;
      }
      return true;
    };

    if (categoryPreference !== 'All') {
      recommendedBranch = categoryPreference.toLowerCase();
      pathSteps.push(`→ Stream Override: Force Candidate Category Preference [${categoryPreference.toUpperCase()}]`);
    }

    pathSteps.push(`→ Final Decision Leaf Node: Recommended Category Class [${recommendedBranch.toUpperCase()}]`);
    setDecisionTreePath(pathSteps);

    // 3. Score all jobs against candidate parameters, filtering by educational suitability
    let suitableJobs = jobs.filter(job => isEducationSuitable(qualification, job.qualification));
    
    // Filter strictly by preferred category if selected
    if (categoryPreference !== 'All') {
      const preferredLower = categoryPreference.toLowerCase();
      suitableJobs = suitableJobs.filter(job => (job.category || '').toLowerCase() === preferredLower);
    }

    const matchesList = suitableJobs.map(job => {
      let score = 30; // base score
      let matchReason = "Generic match";

      // Match category
      if (job.category === recommendedBranch) {
        score += 45;
        matchReason = `Highly matched since you fit the [${recommendedBranch.toUpperCase()}] stream.`;
      }

      // Match qualification
      const qualLower = (qualification || '').toLowerCase();
      const jobQualLower = (job.qualification || '').toLowerCase();
      
      if (qualLower === 'engineering' && (jobQualLower.includes('engineering') || jobQualLower.includes('diploma') || jobQualLower.includes('degree'))) {
        score += 20;
        matchReason = `Direct match for your Engineering background.`;
      } else if (qualLower === 'b.ed' && jobQualLower.includes('b.ed')) {
        score += 25;
        matchReason = `Directly matches your teaching certifications.`;
      } else if (qualLower === '10th' && jobQualLower.includes('10th')) {
        score += 20;
        matchReason = `Matches high suitability Class 10/Matriculation standards.`;
      } else if (qualLower === 'pg' && (jobQualLower.includes('post graduate') || jobQualLower.includes('pg') || jobQualLower.includes('master') || jobQualLower.includes('m.sc') || jobQualLower.includes('mba') || jobQualLower.includes('m.tech'))) {
        score += 30;
        matchReason = `Premium match for your Post Graduate (PG) specialization.`;
      } else if (qualLower === 'phd' && (jobQualLower.includes('phd') || jobQualLower.includes('doctor') || jobQualLower.includes('research') || jobQualLower.includes('m.phil'))) {
        score += 35;
        matchReason = `Elite match for your PhD / Doctorate level research background.`;
      }

      // Keyword match bonus
      foundKeywords.forEach(kw => {
        const titleSafe = (job.title || '').toLowerCase();
        const descSafe = (job.shortDesc || '').toLowerCase();
        if (titleSafe.includes(kw) || descSafe.includes(kw)) {
          score += 5;
        }
      });

      // Bound score to 98% maximum, 20% minimum
      score = Math.min(Math.max(score, 20), 98);

      return {
        job,
        score,
        matchReason
      };
    });

    // Sort by score descending
    matchesList.sort((a, b) => b.score - a.score);
    setRecommendations(matchesList);
  };

  // Run on mount or whenever inputs change to keep recommendations updated in real-time
  React.useEffect(() => {
    handleRunAiAnalysis();
  }, [qualification, resumeText, categoryPreference, candidateName, jobs]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8" id="ai-recommender-container">
      
      {/* Title Header with custom spacing */}
      <div className="space-y-2 border-b border-gray-200 pb-5">
        <div className="flex items-center space-x-2.5">
          <Brain className="w-8 h-8 text-indigo-600" />
          <h2 className="text-2xl md:text-3.5xl font-extrabold text-gray-900 tracking-tight">
            AI Intelligent Job Recommendation System
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Candidate Input Form (cols-5) with Premium Glowing Border */}
        <div className="lg:col-span-5 ai-glow-border shadow-lg">
          <div className="ai-glow-border-inner p-6 space-y-5">
            <div className="flex items-center space-x-2 border-b border-gray-100 pb-3">
              <Sparkles className="w-5 h-5 text-indigo-600 animate-pulse" />
              <h3 className="font-bold text-gray-900 text-base">Candidate Profile Classifier Inputs</h3>
            </div>

            <div className="space-y-4">
              {/* Name Input */}
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">Candidate Full Name</label>
                <input
                  type="text"
                  value={candidateName}
                  onChange={(e) => setCandidateName(e.target.value)}
                  placeholder="Enter your name..."
                  className="w-full bg-slate-50 border border-gray-300 rounded-xl px-4 py-2.5 text-sm text-gray-800 outline-none focus:border-indigo-500 transition-all font-semibold"
                />
              </div>

              {/* Education level Selection */}
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">Highest Educational Level</label>
                <select
                  value={qualification}
                  onChange={(e) => setQualification(e.target.value)}
                  className="w-full bg-slate-50 border border-gray-300 rounded-xl px-4 py-2.5 text-sm text-gray-800 outline-none font-bold focus:border-indigo-500 cursor-pointer"
                >
                  <option value="10th">Class 10th / Matriculation</option>
                  <option value="12th">Class 12th / Intermediate</option>
                  <option value="Degree">General Graduate (B.Sc / B.Com / B.A)</option>
                  <option value="Engineering">Engineering Degree / B.Tech / Diploma</option>
                  <option value="B.Ed">B.Ed / Teaching Degree</option>
                  <option value="PG">Post Graduate (PG / Master's Degree)</option>
                  <option value="PhD">PhD / Doctorate Research</option>
                </select>
              </div>

              {/* Resume Skills / Keyword parsing */}
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">Professional Skills / Resume Summary</label>
                <textarea
                  value={resumeText}
                  onChange={(e) => setResumeText(e.target.value)}
                  rows={4}
                  placeholder="List your skills, certifications, interests or paste a raw resume bio..."
                  className="w-full bg-slate-50 border border-gray-300 rounded-xl px-4 py-2.5 text-sm text-gray-800 outline-none focus:border-indigo-500 transition-all font-medium leading-relaxed resize-none"
                ></textarea>
                <p className="text-[10px] text-gray-400 mt-1">NLP model will extract semantic keywords from this text block.</p>
              </div>

              {/* Preferred Stream */}
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">Preferred Job Category</label>
                <select
                  value={categoryPreference}
                  onChange={(e) => setCategoryPreference(e.target.value)}
                  className="w-full bg-slate-50 border border-gray-300 rounded-xl px-4 py-2.5 text-sm text-gray-800 outline-none font-bold focus:border-indigo-500 cursor-pointer"
                >
                  <option value="All">No Strict Preference (Let AI Decide)</option>
                  <option value="Railway">Railway</option>
                  <option value="SSC">Staff Selection (SSC)</option>
                  <option value="Bank">Banking</option>
                  <option value="Defence">Defence Services</option>
                  <option value="UPSC">Civil Services (UPSC)</option>
                  <option value="Teaching">Teaching</option>
                  <option value="Engineering">Engineering / Research</option>
                </select>
              </div>

              {/* Run Recommendation Engine */}
              <button
                type="button"
                onClick={handleRunAiAnalysis}
                className="w-full py-3.5 bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-bold rounded-xl text-sm transition-all shadow-md hover:shadow-lg cursor-pointer flex items-center justify-center space-x-2 hover:brightness-110 active:scale-[0.99]"
              >
                <Brain className="w-5 h-5" />
                <span>Search</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Side: Analysis Visualizer & Recommendations List (cols-7) */}
        <div className="lg:col-span-7 space-y-6">
          {!analysisActive ? (
            <div className="bg-slate-50 rounded-2xl border-2 border-dashed border-gray-200 p-12 text-center text-gray-500 space-y-4">
              <div className="w-16 h-16 rounded-full bg-indigo-50 flex items-center justify-center mx-auto text-indigo-500 border border-indigo-100">
                <Brain className="w-8 h-8 animate-pulse" />
              </div>
              <h4 className="font-bold text-gray-800 text-lg">AI Engine Ready</h4>
              <p className="text-sm max-w-sm mx-auto">
                Fill out the candidate profile form and trigger the matcher. The Decision Tree and NLP algorithms will compute best fitting careers instantly!
              </p>
            </div>
          ) : (
            <>
              {/* Decision Tree Traversal Visualization */}
              <div className="bg-slate-900 text-white rounded-2xl p-5 shadow-lg border border-slate-800 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div className="flex items-center space-x-2 text-indigo-400">
                    <GitBranch className="w-5 h-5" />
                    <h4 className="font-bold text-sm uppercase tracking-wide">Decision Tree Path Traversed</h4>
                  </div>
                  <span className="text-[10px] text-gray-400 font-mono flex items-center bg-slate-950 px-2.5 py-1 rounded">
                    <Terminal className="w-3 h-3 mr-1" /> Class: DecisionTreeClassifier
                  </span>
                </div>

                {/* Vertical tree representation */}
                <div className="space-y-2 font-mono text-xs text-slate-300 pl-2">
                  {decisionTreePath.map((step, idx) => (
                    <div 
                      key={idx} 
                      className={`p-2 rounded flex items-center space-x-2 ${
                        idx === decisionTreePath.length - 1 
                          ? 'bg-indigo-950/80 border border-indigo-800 text-indigo-200 font-bold' 
                          : 'bg-slate-850/40 border-l-2 border-indigo-500'
                      }`}
                    >
                      <span>{step}</span>
                    </div>
                  ))}
                </div>

                {/* NLP Keywords Extracted Badge Panel */}
                <div className="border-t border-slate-800 pt-3 space-y-2">
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">NLP Extracted Resume Keywords:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {nlpKeywordsExtracted.length > 0 ? (
                      nlpKeywordsExtracted.map((kw, idx) => (
                        <span key={idx} className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded text-xs border border-slate-700">
                          #{kw}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-slate-500 italic">No semantic keywords found. Using generic default weights.</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Recommendations Ranked Output List */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-gray-200 pb-2">
                  <h4 className="font-bold text-gray-900 text-base flex items-center space-x-2">
                    <Briefcase className="w-5 h-5 text-[#1E57C3]" />
                    <span>Ranked AI Recommendations ({recommendations.length})</span>
                  </h4>
                  <span className="text-xs text-indigo-600 font-bold bg-indigo-50 px-2.5 py-1 rounded-full">Sorted by Match Score</span>
                </div>

                <div className="space-y-3.5">
                  {recommendations.slice(0, 5).map(({ job, score, matchReason }, index) => (
                    <div 
                      key={job.id} 
                      className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm hover:border-indigo-400 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative overflow-hidden"
                    >
                      {/* Left Side Details */}
                      <div className="space-y-2 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="bg-indigo-50 text-indigo-700 text-[10px] font-bold uppercase px-2 py-0.5 rounded border border-indigo-100">
                            {job.categoryLabel}
                          </span>
                          <span className="text-xs text-slate-400 font-mono">ID: {job.id}</span>
                        </div>
                        <h5 className="font-bold text-gray-900 text-sm md:text-base">{job.title}</h5>
                        <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">{job.shortDesc}</p>
                        
                        {/* NLP Reason */}
                        <div className="text-[11px] text-indigo-600 bg-indigo-50/50 rounded-lg p-2 flex items-center space-x-1 border border-indigo-100/35">
                          <CheckCircle className="w-3.5 h-3.5 shrink-0" />
                          <span><strong>Model Reason:</strong> {matchReason}</span>
                        </div>
                      </div>

                      {/* Right Side Score circle */}
                      <div className="flex sm:flex-col items-center justify-between sm:justify-center gap-2 border-t sm:border-t-0 sm:border-l border-gray-100 pt-3 sm:pt-0 sm:pl-4 shrink-0 text-center">
                        <div>
                          <div className="text-xl font-extrabold text-indigo-700 font-mono leading-none">{score}%</div>
                          <div className="text-[9px] text-gray-400 uppercase tracking-wider font-bold mt-1">Match Confidence</div>
                        </div>
                        <button
                          type="button"
                          onClick={() => onViewDetails(job)}
                          className="px-4 py-2 bg-[#1E57C3] hover:bg-[#1546A1] text-white text-xs font-bold rounded-lg transition-all cursor-pointer flex items-center space-x-1"
                        >
                          <span>View Details</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
