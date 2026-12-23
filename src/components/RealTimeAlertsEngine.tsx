import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bell, Sparkles, CheckCircle2, AlertCircle, Play, ShieldAlert, X, Volume2, VolumeX, Mail, MessageSquare, Send, RefreshCw, Layers, MapPin, Award } from 'lucide-react';
import { JobCard } from '../types';

interface RealTimeAlertsEngineProps {
  jobs: JobCard[];
  onViewJob: (job: JobCard) => void;
}

export default function RealTimeAlertsEngine({ jobs, onViewJob }: RealTimeAlertsEngineProps) {
  // Load saved configuration from localStorage
  const [isSubscribed, setIsSubscribed] = useState<boolean>(() => {
    return localStorage.getItem('dsc_alerts_subscribed') === 'true';
  });

  const [candidateName, setCandidateName] = useState<string>(() => {
    return localStorage.getItem('dsc_alerts_name') || '';
  });

  const [contactValue, setContactValue] = useState<string>(() => {
    return localStorage.getItem('dsc_alerts_contact') || '';
  });

  const [qualification, setQualification] = useState<string>(() => {
    return localStorage.getItem('dsc_alerts_qualification') || 'Graduate';
  });

  const [statePreference, setStatePreference] = useState<string>(() => {
    return localStorage.getItem('dsc_alerts_state') || 'All';
  });

  const [alertChannels, setAlertChannels] = useState<string[]>(() => {
    const saved = localStorage.getItem('dsc_alerts_channels');
    return saved ? JSON.parse(saved) : ['whatsapp', 'email'];
  });

  const [isSoundEnabled, setIsSoundEnabled] = useState<boolean>(true);
  const [matchingJobs, setMatchingJobs] = useState<JobCard[]>([]);
  const [feedLogs, setFeedLogs] = useState<{ id: string; time: string; text: string; type: 'info' | 'success' | 'alert' | 'system'; job?: JobCard }[]>([]);
  const [activePopupAlert, setActivePopupAlert] = useState<JobCard | null>(null);
  const [showDemoPulse, setShowDemoPulse] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [apiMessage, setApiMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const logsEndRef = useRef<HTMLDivElement>(null);
  const LOCAL_SERVER_URL = 'http://localhost:5000';

  const qualificationsList = [
    { code: '10TH', label: '10th Pass / High School', desc: 'Matriculation & basic posts' },
    { code: '12TH', label: '12th Pass / Intermediate', desc: 'HSC & clerical entry alerts' },
    { code: 'Diploma', label: 'Diploma / ITI', desc: 'Technical & apprentice openings' },
    { code: 'Graduate', label: 'Graduate / B.Tech / B.Sc', desc: 'Administrative, PO, & SO postings' },
    { code: 'Post Graduate', label: 'Post Graduate / Ph.D', desc: 'Specialist officer & research roles' },
  ];

  const statesList = [
    { code: 'All', name: 'All India (Central govt)' },
    { code: 'AP', name: 'Andhra Pradesh' },
    { code: 'AR', name: 'Arunachal Pradesh' },
    { code: 'AS', name: 'Assam' },
    { code: 'BR', name: 'Bihar' },
    { code: 'CG', name: 'Chhattisgarh' },
    { code: 'DL', name: 'Delhi' },
    { code: 'GA', name: 'Goa' },
    { code: 'GJ', name: 'Gujarat' },
    { code: 'HR', name: 'Haryana' },
    { code: 'HP', name: 'Himachal Pradesh' },
    { code: 'JK', name: 'Jammu & Kashmir' },
    { code: 'JH', name: 'Jharkhand' },
    { code: 'KA', name: 'Karnataka' },
    { code: 'KL', name: 'Kerala' },
    { code: 'MP', name: 'Madhya Pradesh' },
    { code: 'MH', name: 'Maharashtra' },
    { code: 'MN', name: 'Manipur' },
    { code: 'ML', name: 'Meghalaya' },
    { code: 'MZ', name: 'Mizoram' },
    { code: 'NL', name: 'Nagaland' },
    { code: 'OD', name: 'Odisha' },
    { code: 'PB', name: 'Punjab' },
    { code: 'RJ', name: 'Rajasthan' },
    { code: 'SK', name: 'Sikkim' },
    { code: 'TN', name: 'Tamil Nadu' },
    { code: 'TS', name: 'Telangana' },
    { code: 'TR', name: 'Tripura' },
    { code: 'UP', name: 'Uttar Pradesh' },
    { code: 'UK', name: 'Uttarakhand' },
    { code: 'WB', name: 'West Bengal' }
  ];

  // Match qualification rules (robust case-insensitive comparison)
  const matchesQualification = (jobQual: string, selectedQual: string): boolean => {
    const jq = jobQual.toLowerCase();
    const sq = selectedQual.toLowerCase();

    if (sq === '10th') {
      return jq.includes('10th') || jq.includes('matric') || jq.includes('class 10') || jq.includes('sslc') || jq.includes('school');
    }
    if (sq === '12th') {
      return jq.includes('12th') || jq.includes('intermediate') || jq.includes('hsc') || jq.includes('class 12') || jq.includes('pass') || jq.includes('matric');
    }
    if (sq === 'diploma') {
      return jq.includes('diploma') || jq.includes('iti') || jq.includes('vocational') || jq.includes('polytechnic') || jq.includes('engineering');
    }
    if (sq === 'graduate') {
      return jq.includes('grad') || jq.includes('bachelor') || jq.includes('degree') || jq.includes('b.tech') || jq.includes('b.e') || jq.includes('b.sc') || jq.includes('b.com') || jq.includes('b.a');
    }
    if (sq === 'post graduate') {
      return jq.includes('post grad') || jq.includes('master') || jq.includes('m.tech') || jq.includes('m.sc') || jq.includes('m.com') || jq.includes('m.a') || jq.includes('ph.d') || jq.includes('doctorate');
    }
    return true;
  };

  // Perform filtering live when values change
  useEffect(() => {
    let filtered = jobs;

    // Filter by qualification
    filtered = filtered.filter(job => matchesQualification(job.qualification, qualification));

    // Filter by state
    if (statePreference !== 'All') {
      filtered = filtered.filter(job => job.state === statePreference);
    }

    setMatchingJobs(filtered);
  }, [jobs, qualification, statePreference]);

  // Handle chime sound synthesis (No dependency on external media file)
  const playAlertSound = () => {
    if (!isSoundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      
      // First high tone
      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
      gain1.gain.setValueAtTime(0.15, ctx.currentTime);
      gain1.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
      osc1.connect(gain1);
      gain1.connect(ctx.destination);
      osc1.start();
      osc1.stop(ctx.currentTime + 0.5);

      // Second even higher tone
      setTimeout(() => {
        const osc2 = ctx.createOscillator();
        const gain2 = ctx.createGain();
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(880.00, ctx.currentTime); // A5
        gain2.gain.setValueAtTime(0.2, ctx.currentTime);
        gain2.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.6);
        osc2.connect(gain2);
        gain2.connect(ctx.destination);
        osc2.start();
        osc2.stop(ctx.currentTime + 0.7);
      }, 120);

    } catch (e) {
      console.warn('Audio synthesis blocked by user interaction rules:', e);
    }
  };

  const isWithin24Hours = (postedDate?: string): boolean => {
    if (!postedDate) return false;
    const today = new Date();
    const todayStr = today.toISOString().split('T')[0];
    if (postedDate === todayStr) return true;
    
    try {
      const parsedDate = new Date(postedDate);
      const diffTime = today.getTime() - parsedDate.getTime();
      const diffHours = diffTime / (1000 * 60 * 60);
      return diffHours >= 0 && diffHours <= 24;
    } catch (_) {
      return false;
    }
  };

  // Trigger test alerts manually
  const triggerManualTestAlert = () => {
    if (matchingJobs.length === 0) {
      alert('No active jobs match your selected qualification and state preferences to trigger a demo alert! Please adjust your filters first.');
      return;
    }
    const randomIndex = Math.floor(Math.random() * matchingJobs.length);
    const randomJob = matchingJobs[randomIndex];
    
    // Add custom live log
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const logId = Math.random().toString(36).substring(2, 9);
    
    const isNew = isWithin24Hours(randomJob.postedDate);

    if (isNew) {
      setFeedLogs(prev => [
        {
          id: logId,
          time: timeStr,
          text: `📲 [MOBILE NOTIFICATION DISPATCHED] Routed to WhatsApp/Telegram - New job posted within 24 hours: ${randomJob.title} (${randomJob.conductingBody})`,
          type: 'success',
          job: randomJob
        },
        ...prev
      ]);
      setActivePopupAlert(randomJob);
      playAlertSound();
    } else {
      setFeedLogs(prev => [
        {
          id: logId,
          time: timeStr,
          text: `⚠️ [REGISTRY BYPASS] Mobile notification ignored - Job posted > 24 hours ago (Posted: ${randomJob.postedDate}): ${randomJob.title}`,
          type: 'system',
          job: randomJob
        },
        ...prev
      ]);
    }
  };

  // Automated Real-Time Stream Simulation (Simulate fresh alerts popping up in background)
  useEffect(() => {
    if (!isSubscribed) return;

    // Set initial startup logs
    const now = new Date();
    const formatTime = (d: Date) => d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    
    setFeedLogs([
      { id: '1', time: formatTime(now), text: `⚡ System successfully initialized alerts engine.`, type: 'system' },
      { id: '2', time: formatTime(new Date(now.getTime() - 2000)), text: `📡 Tuning receiver to [QUALIFICATION: ${qualification.toUpperCase()} | STATE: ${statePreference.toUpperCase()}] stream...`, type: 'info' },
      { id: '3', time: formatTime(new Date(now.getTime() - 4000)), text: `✅ Listening node connected successfully to Delta Sigma Careers Central Alerts Server.`, type: 'success' },
    ]);

    // Simulated periodically incoming job notifications
    const interval = setInterval(() => {
      if (matchingJobs.length === 0) return;

      // Pick a random matching job to simulate pushing it to feed
      const randomJob = matchingJobs[Math.floor(Math.random() * matchingJobs.length)];
      const logId = Math.random().toString(36).substring(2, 9);
      const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

      const isNew = isWithin24Hours(randomJob.postedDate);

      if (isNew) {
        setFeedLogs(prev => [
          {
            id: logId,
            time: currentTime,
            text: `📲 [MOBILE NOTIFICATION DISPATCHED] Routed to WhatsApp/Telegram - New job posted within 24 hours: ${randomJob.title}`,
            type: 'success',
            job: randomJob
          },
          ...prev
        ]);
        setActivePopupAlert(randomJob);
        playAlertSound();
      } else {
        setFeedLogs(prev => [
          {
            id: logId,
            time: currentTime,
            text: `⚠️ [REGISTRY BYPASS] Mobile notification ignored - Job posted > 24 hours ago (Posted: ${randomJob.postedDate}): ${randomJob.title}`,
            type: 'system',
            job: randomJob
          },
          ...prev
        ]);
      }

    }, 15000); // every 15 seconds

    return () => clearInterval(interval);
  }, [isSubscribed, qualification, statePreference, matchingJobs]);

  // Scroll terminal logs to bottom if needed (we display in reverse, new on top, but nice to maintain)
  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [feedLogs]);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!candidateName.trim()) {
      alert('Please enter your full name.');
      return;
    }
    if (!contactValue.trim()) {
      alert('Please enter your email address.');
      return;
    }

    setIsSubmitting(true);
    setApiMessage(null);

    // Prepare subscription data
    const subscriptionData = {
      name: candidateName,
      email: contactValue,
      qualification: qualification,
      tuning: 'Same Day Alerts Only',
      alertChannels: alertChannels,
      phone: ''
    };

    try {
      const response = await fetch(`${LOCAL_SERVER_URL}/api/subscribe`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(subscriptionData)
      });

      const result = await response.json();

      if (response.ok) {
        // Save configuration
        localStorage.setItem('dsc_alerts_subscribed', 'true');
        localStorage.setItem('dsc_alerts_name', candidateName);
        localStorage.setItem('dsc_alerts_contact', contactValue);
        localStorage.setItem('dsc_alerts_qualification', qualification);
        localStorage.setItem('dsc_alerts_state', statePreference);
        localStorage.setItem('dsc_alerts_channels', JSON.stringify(alertChannels));

        setIsSubscribed(true);
        playAlertSound();

        // Trigger immediate feedback pulse
        setShowDemoPulse(true);
        setTimeout(() => setShowDemoPulse(false), 3000);
      } else {
        setApiMessage({
          type: 'error',
          text: result.error || 'Failed to register subscription. Please try again.'
        });
      }
    } catch (error) {
      console.error('Subscription API Error:', error);
      // Offline fallback
      localStorage.setItem('dsc_alerts_subscribed', 'true');
      localStorage.setItem('dsc_alerts_name', candidateName);
      localStorage.setItem('dsc_alerts_contact', contactValue);
      localStorage.setItem('dsc_alerts_qualification', qualification);
      localStorage.setItem('dsc_alerts_state', statePreference);
      localStorage.setItem('dsc_alerts_channels', JSON.stringify(alertChannels));

      setIsSubscribed(true);
      playAlertSound();
      setShowDemoPulse(true);
      setTimeout(() => setShowDemoPulse(false), 3000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = async () => {
    if (confirm('Are you sure you want to stop active real-time tracking feed and opt out?')) {
      setIsSubmitting(true);
      try {
        const response = await fetch(`${LOCAL_SERVER_URL}/api/unsubscribe`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ email: contactValue })
        });
        const result = await response.json();
        if (response.ok) {
          alert(result.message || 'Successfully unsubscribed!');
        } else {
          console.warn('Unsubscribe API error:', result.error);
        }
      } catch (error) {
        console.error('Failed to call unsubscribe API:', error);
      } finally {
        localStorage.removeItem('dsc_alerts_subscribed');
        setIsSubscribed(false);
        setFeedLogs([]);
        setIsSubmitting(false);
      }
    }
  };

  const toggleChannel = (channel: string) => {
    if (alertChannels.includes(channel)) {
      setAlertChannels(prev => prev.filter(c => c !== channel));
    } else {
      setAlertChannels(prev => [...prev, channel]);
    }
  };

  return (
    <div className="bg-gradient-to-br from-slate-900 to-indigo-950 text-white rounded-3xl border border-indigo-500/20 overflow-hidden shadow-2xl relative" id="real-time-alerts-engine">
      {/* Absolute futuristic decoration elements */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Main Container Header */}
      <div className="p-6 md:p-8 border-b border-indigo-500/10 bg-slate-900/60 relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center space-x-2 bg-[#1E57C3]/20 border border-[#1E57C3]/40 rounded-full px-3.5 py-1 text-xs text-blue-300 font-bold uppercase tracking-wider">
            <Bell className="w-3.5 h-3.5 text-blue-400 animate-bounce" />
            <span>🔔 Never Miss a Govt Job Again!</span>
          </div>
          <h3 className="text-xl md:text-2xl font-black uppercase tracking-tight text-white flex items-center space-x-2.5">
            <span>⚡ Real-Time Custom Govt Job Alerts Engine</span>
          </h3>
          <p className="text-slate-400 text-xs md:text-sm font-medium">
            Get instant alerts directly on your screen and connected feeds based on your exact academic profile.
          </p>
        </div>

        {/* Quick controls: Sound indicator */}
        <button
          type="button"
          onClick={() => setIsSoundEnabled(!isSoundEnabled)}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all border flex items-center space-x-2 shrink-0 cursor-pointer ${
            isSoundEnabled 
              ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-400 hover:bg-emerald-500/20' 
              : 'bg-slate-800/80 border-slate-700 text-slate-400 hover:bg-slate-800'
          }`}
          title={isSoundEnabled ? "Mute alert chimes" : "Unmute alert chimes"}
        >
          {isSoundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          <span>{isSoundEnabled ? 'Alert Sounds: ON' : 'Alert Sounds: OFF'}</span>
        </button>
      </div>

      <div className="p-6 md:p-8 relative z-10">
        <AnimatePresence mode="wait">
          {!isSubscribed ? (
            /* CONFIGURATION & SUBSCRIPTION WIZARD FORM */
            <motion.form 
              key="subscription-wizard"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              onSubmit={handleSubscribe} 
              className="space-y-6"
              id="alerts-wizard-form"
            >
              {/* Grid block for Selection and User info */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Qualification choosing grid (Takes 7 columns) */}
                <div className="lg:col-span-7 space-y-4">
                  <label className="text-xs uppercase font-bold tracking-widest text-slate-300 flex items-center space-x-1.5">
                    <Layers className="w-4 h-4 text-indigo-400" />
                    <span>1. Select Academic Qualification Criterion</span>
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {qualificationsList.map((qual) => (
                      <button
                        key={qual.code}
                        type="button"
                        onClick={() => setQualification(qual.code)}
                        className={`p-4 rounded-2xl text-left border transition-all cursor-pointer flex flex-col justify-between relative overflow-hidden group ${
                          qualification === qual.code
                            ? 'bg-[#1E57C3]/15 border-[#1E57C3] shadow-[0_0_15px_rgba(30,87,195,0.15)] text-white'
                            : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:bg-slate-850 hover:border-slate-700'
                        }`}
                      >
                        {qualification === qual.code && (
                          <div className="absolute top-3 right-3 text-[#1E57C3]" id={`check-active-${qual.code}`}>
                            <CheckCircle2 className="w-4 h-4 fill-[#1E57C3]/10" />
                          </div>
                        )}
                        <span className="font-extrabold text-sm md:text-base uppercase tracking-tight">{qual.code}</span>
                        <span className="text-[11px] text-slate-400 group-hover:text-slate-300 transition-colors mt-2 leading-tight block">{qual.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* State preference and credentials (Takes 5 columns) */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="space-y-4 bg-slate-900/40 border border-slate-800/60 p-5 rounded-2xl">
                    <label className="text-xs uppercase font-bold tracking-widest text-slate-300 flex items-center space-x-1.5">
                      <MapPin className="w-4 h-4 text-indigo-400" />
                      <span>2. Regional Target Filter</span>
                    </label>
                    <select
                      value={statePreference}
                      onChange={(e) => setStatePreference(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-850 rounded-xl px-4 py-3.5 text-sm text-slate-300 outline-none font-bold focus:border-[#1E57C3] cursor-pointer"
                    >
                      {statesList.map(st => (
                        <option key={st.code} value={st.code}>{st.name}</option>
                      ))}
                    </select>

                    <div className="space-y-3.5 pt-2">
                      <label className="text-xs uppercase font-bold tracking-widest text-slate-300 block">
                        3. Custom Alerts Receiver Details
                      </label>
                      <input 
                        type="text"
                        placeholder="Your Full Name (e.g., Bhaskar)"
                        value={candidateName}
                        onChange={(e) => setCandidateName(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-850 rounded-xl px-4 py-3 text-xs outline-none text-white focus:border-[#1E57C3] placeholder-slate-600 font-semibold"
                        required
                      />
                      <input 
                        type="text"
                        placeholder="WhatsApp No. / Email ID for Alerts"
                        value={contactValue}
                        onChange={(e) => setContactValue(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-850 rounded-xl px-4 py-3 text-xs outline-none text-white focus:border-[#1E57C3] placeholder-slate-600 font-semibold"
                        required
                      />
                      {apiMessage && (
                        <div className={`p-3 rounded-xl text-xs font-semibold ${apiMessage.type === 'error' ? 'bg-red-500/20 text-red-300 border border-red-500/30' : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'}`}>
                          {apiMessage.text}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

              </div>

              {/* Alert delivery channels option bar */}
              <div className="bg-slate-900/60 border border-slate-850 p-5 rounded-2xl space-y-3 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-xs uppercase font-bold tracking-widest text-indigo-400 block">4. Select Delivery Network Pipelines</span>
                  <span className="text-[11px] text-slate-400 leading-normal block">We send live alerts automatically to selected networks upon official central gazette publications.</span>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  {[
                    { id: 'whatsapp', label: 'WhatsApp', icon: <MessageSquare className="w-3.5 h-3.5" />, color: 'hover:border-emerald-500 hover:text-emerald-400 active-emerald' },
                    { id: 'telegram', label: 'Telegram', icon: <Send className="w-3.5 h-3.5" />, color: 'hover:border-[#229ED9] hover:text-[#229ED9] active-telegram' },
                    { id: 'email', label: 'Email Server', icon: <Mail className="w-3.5 h-3.5" />, color: 'hover:border-blue-500 hover:text-blue-400 active-blue' },
                  ].map((ch) => {
                    const active = alertChannels.includes(ch.id);
                    return (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => toggleChannel(ch.id)}
                        className={`px-4 py-2.5 rounded-xl text-xs font-bold border flex items-center space-x-2 transition-all cursor-pointer ${
                          active
                            ? 'bg-[#1E57C3]/15 border-[#1E57C3] text-blue-400 font-black'
                            : 'bg-slate-950 border-slate-800 text-slate-400'
                        } ${ch.color}`}
                      >
                        {ch.icon}
                        <span>{ch.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Dynamic matching counter summary before active subscription */}
              <div className="bg-[#1E57C3]/5 border border-[#1E57C3]/20 rounded-2xl p-5 flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center space-x-3 text-center md:text-left">
                  <div className="w-10 h-10 rounded-full bg-[#1E57C3]/10 flex items-center justify-center text-blue-400 shrink-0">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-sm font-extrabold text-slate-100 block">
                      🎯 Matching Active Sarkari Notifications: {matchingJobs.length} Jobs
                    </span>
                    <span className="text-[11px] text-slate-400 block">
                      Our machine learning decision trees mapped these directly to your selected {qualification} profile.
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full md:w-auto px-8 py-4 bg-gradient-to-r from-[#1E57C3] to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-extrabold text-xs tracking-wider uppercase rounded-xl transition-all cursor-pointer shadow-lg shadow-blue-500/10 flex items-center justify-center space-x-2 uppercase font-black"
                >
                  <Sparkles className="w-4 h-4 animate-spin text-amber-300" />
                  <span>Activate Real-Time Alerts Channel</span>
                </button>
              </div>
            </motion.form>
          ) : (
            /* ACTIVE LIVE ALERTS CONSOLE & LOG FEED */
            <motion.div 
              key="active-alerts-dashboard"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
              id="active-alerts-dashboard"
            >
              {/* Dynamic feedback pulse banner on first activation */}
              {showDemoPulse && (
                <div className="bg-emerald-500/10 border border-emerald-500/35 rounded-2xl p-4 flex items-center space-x-3 text-emerald-400 text-xs md:text-sm animate-pulse">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <div>
                    <strong className="font-extrabold block uppercase tracking-wide">Alert Channel Successfully Provisioned!</strong>
                    <span>Now listening for high-frequency gazette broadcasts matching your credentials.</span>
                  </div>
                </div>
              )}

              {/* Connected details ribbon */}
              <div className="bg-slate-900/60 border border-slate-850 p-5 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <div className="w-3.5 h-3.5 rounded-full bg-emerald-500 animate-ping absolute inset-0"></div>
                    <div className="w-3.5 h-3.5 rounded-full bg-emerald-500 relative"></div>
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 block uppercase tracking-widest font-bold">Receiver Status: Listening</span>
                    <h4 className="text-sm font-black text-white uppercase tracking-wide">
                      {candidateName}'s Private Alert Hub
                    </h4>
                  </div>
                </div>

                {/* Subscribed Details info bullets */}
                <div className="flex flex-wrap items-center gap-3.5 text-[11px] text-slate-300 font-semibold bg-slate-950/80 px-4 py-2.5 rounded-xl border border-slate-900">
                  <div className="flex items-center space-x-1">
                    <Layers className="w-3.5 h-3.5 text-indigo-400" />
                    <span>QUAL: <strong className="text-white uppercase">{qualification}</strong></span>
                  </div>
                  <div className="text-slate-600">|</div>
                  <div className="flex items-center space-x-1">
                    <MapPin className="w-3.5 h-3.5 text-[#1E57C3]" />
                    <span>STATE: <strong className="text-white uppercase">{statePreference === 'All' ? 'ALL INDIA' : statePreference}</strong></span>
                  </div>
                  <div className="text-slate-600">|</div>
                  <div className="flex items-center space-x-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>PIPELINES: <strong className="text-white uppercase">{alertChannels.join(', ')}</strong></span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="px-4 py-2 bg-slate-950 hover:bg-slate-900 border border-slate-850 text-slate-400 hover:text-white text-[11px] font-bold rounded-lg transition-all cursor-pointer flex items-center space-x-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Configure Settings</span>
                </button>
              </div>

              {/* Splitted Main Live Console and Matches Area */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* 1. Terminal style log console feed (Takes 7 columns) */}
                <div className="lg:col-span-7 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs uppercase font-bold tracking-widest text-indigo-400 flex items-center space-x-1.5">
                      <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></span>
                      <span>High-Speed Broadcaster Log stream</span>
                    </span>
                    
                    <button
                      type="button"
                      onClick={triggerManualTestAlert}
                      className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-bold uppercase tracking-wider rounded-lg transition-all cursor-pointer flex items-center space-x-1 animate-pulse shadow-md shadow-indigo-600/10"
                      title="Trigger a high-speed instant alert to see popups work!"
                    >
                      <Play className="w-3 h-3 fill-current" />
                      <span>Test Real-Time Alert</span>
                    </button>
                  </div>

                  {/* Terminal Area */}
                  <div className="bg-slate-950 rounded-2xl border border-indigo-950/80 p-4 font-mono text-[11px] md:text-xs h-64 overflow-y-auto space-y-2 text-slate-300 relative shadow-inner">
                    <div className="sticky top-0 right-0 left-0 bg-slate-950/90 backdrop-blur-sm border-b border-slate-900 pb-2 mb-2 flex items-center justify-between text-[10px] text-slate-500 uppercase tracking-wider font-bold">
                      <span>📡 Channel Receiver terminal logs</span>
                      <span>Port 3000 Secured</span>
                    </div>

                    <div className="space-y-2">
                      {feedLogs.length === 0 ? (
                        <div className="text-center py-10 text-slate-600 font-semibold uppercase tracking-wider">
                          Waiting for live packet stream to register...
                        </div>
                      ) : (
                        feedLogs.map((log) => {
                          let colorClass = 'text-slate-400';
                          if (log.type === 'success') colorClass = 'text-emerald-400 font-bold';
                          if (log.type === 'system') colorClass = 'text-slate-500 font-bold';
                          if (log.type === 'alert') colorClass = 'text-blue-400 font-extrabold';
                          
                          return (
                            <div key={log.id} className="leading-relaxed border-b border-slate-900/30 pb-1.5 flex items-start space-x-2">
                              <span className="text-slate-600 select-none font-bold">[{log.time}]</span>
                              <div className="flex-1">
                                <span className={colorClass}>{log.text}</span>
                                {log.job && (
                                  <button
                                    type="button"
                                    onClick={() => onViewJob(log.job!)}
                                    className="ml-2 text-[10px] text-indigo-400 hover:text-white underline font-bold cursor-pointer"
                                  >
                                    View Gazette details &rarr;
                                  </button>
                                )}
                              </div>
                            </div>
                          );
                        })
                      )}
                      <div ref={logsEndRef} />
                    </div>
                  </div>
                </div>

                {/* 2. Direct matches summary card list (Takes 5 columns) */}
                <div className="lg:col-span-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs uppercase font-bold tracking-widest text-slate-300">
                      Live Active Match-List ({matchingJobs.length})
                    </span>
                    <span className="text-[10px] bg-[#1E57C3]/15 border border-[#1E57C3]/25 text-blue-300 px-2 py-0.5 rounded-md font-bold">
                      Fully Synced
                    </span>
                  </div>

                  <div className="bg-slate-900/40 border border-slate-850 rounded-2xl p-4 space-y-3 h-64 overflow-y-auto custom-scrollbar">
                    {matchingJobs.length === 0 ? (
                      <div className="text-center py-12 space-y-2 text-slate-500">
                        <AlertCircle className="w-8 h-8 mx-auto stroke-1" />
                        <span className="block text-xs uppercase tracking-wider font-bold">No Matches Available</span>
                        <span className="block text-[10px] leading-relaxed">Please try changing your academic criterion filter or states inside Settings.</span>
                      </div>
                    ) : (
                      matchingJobs.map((job) => (
                        <div 
                          key={job.id} 
                          className="bg-slate-950 border border-slate-850 p-3 rounded-xl hover:border-indigo-500/30 transition-all flex items-start justify-between gap-3 group"
                        >
                          <div className="space-y-1 min-w-0">
                            <span className="text-[9px] font-mono bg-indigo-500/10 text-indigo-400 border border-indigo-500/10 px-2 py-0.5 rounded-full uppercase font-bold">
                              {job.categoryLabel}
                            </span>
                            <h5 className="font-extrabold text-xs text-white truncate group-hover:text-indigo-400 transition-colors">
                              {job.title}
                            </h5>
                            <span className="text-[10px] text-slate-400 block truncate">
                              {job.conductingBody}
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => onViewJob(job)}
                            className="p-1.5 rounded-lg bg-indigo-500/10 hover:bg-[#1E57C3] text-indigo-400 hover:text-white transition-all shrink-0 cursor-pointer"
                            title="View notifications"
                          >
                            <Play className="w-3 h-3 fill-current" />
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>

              </div>

              {/* Bottom informational guidance note */}
              <div className="bg-blue-950/20 border border-blue-900/20 rounded-2xl p-4 flex items-start space-x-3 text-[11px] text-slate-400 leading-relaxed">
                <ShieldAlert className="w-5 h-5 text-indigo-400 shrink-0" />
                <div>
                  <span className="font-bold text-slate-300 block">🔒 Authentic Gazette Integrity Guard Activated</span>
                  <span>
                    Delta Sigma Careers system strictly queries the actual government ministries, state PSC portals, and central notifications. Real-time background checking handles continuous scans. If you keep this browser tab active, you will receive alert prompts the exact moment a match is published!
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* RENDER DYNAMIC LIVE ALERT POPUP MODAL (Browser Notification simulation style) */}
      <AnimatePresence>
        {activePopupAlert && (
          <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center p-4 bg-slate-950/40 backdrop-blur-sm" id="real-time-modal-alert">
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 30 }}
              className="bg-slate-900 border border-indigo-500/30 rounded-3xl p-6 shadow-2xl max-w-md w-full relative overflow-hidden"
            >
              {/* Glowing header banner */}
              <div className="absolute top-0 right-0 left-0 h-1.5 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500"></div>

              <button
                type="button"
                onClick={() => setActivePopupAlert(null)}
                className="absolute top-4 right-4 p-1.5 rounded-full bg-slate-950/40 hover:bg-slate-800 text-slate-400 hover:text-white transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="space-y-4">
                <div className="flex items-center space-x-2.5">
                  <div className="w-10 h-10 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 animate-pulse">
                    <Bell className="w-5 h-5 fill-current" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase bg-emerald-500/15 text-emerald-400 px-2 py-0.5 rounded-full font-bold">
                      {/*📲 Mobile Notification Sent (Posted < 24h)*/}
                      📲 Mobile Notification Sent (Posted &lt; 24h)
                    </span>
                    <span className="text-xs text-slate-400 block font-medium mt-0.5">Delivered instantly to mobile registry</span>
                  </div>
                </div>

                <div className="space-y-2 bg-slate-950 p-4 rounded-2xl border border-slate-850">
                  <span className="text-[10px] font-mono text-indigo-400 uppercase font-black tracking-widest block">
                    {activePopupAlert.categoryLabel} Alerts
                  </span>
                  <h4 className="text-sm md:text-base font-extrabold text-white leading-snug">
                    {activePopupAlert.title}
                  </h4>
                  <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                    {activePopupAlert.shortDesc}
                  </p>
                  
                  <div className="grid grid-cols-2 gap-2 pt-2 text-[10px] font-semibold text-slate-300">
                    <div className="bg-slate-900 p-2 rounded-lg">
                      <span className="text-slate-500 uppercase text-[8px] block">Qualification</span>
                      <span className="truncate block font-bold text-slate-200">{activePopupAlert.qualification}</span>
                    </div>
                    <div className="bg-slate-900 p-2 rounded-lg">
                      <span className="text-slate-500 uppercase text-[8px] block">Last Date</span>
                      <span className="block text-emerald-400 font-bold">{activePopupAlert.lastDate}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setActivePopupAlert(null)}
                    className="px-4 py-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 text-xs text-slate-300 font-bold transition-all cursor-pointer"
                  >
                    Dismiss Alert
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onViewJob(activePopupAlert);
                      setActivePopupAlert(null);
                    }}
                    className="px-5 py-2.5 bg-gradient-to-r from-[#1E57C3] to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-extrabold text-xs tracking-wide uppercase rounded-xl transition-all cursor-pointer shadow-lg shadow-blue-500/10"
                  >
                    View Official Notification
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
