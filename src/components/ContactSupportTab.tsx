import React, { useState, useEffect } from 'react';
import { Mail, Phone, ShieldCheck, CheckCircle2, Send, MessageCircle, Youtube, Facebook, Instagram, Twitter, HelpCircle, BellOff, RefreshCw } from 'lucide-react';

export default function ContactSupportTab() {
  const [name, setName] = useState('');
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [subject, setSubject] = useState('Govt Job Alert Notification Failure');
  const [message, setMessage] = useState('');
  
  // Subscriber synchronization with local storage
  const [isSubscribed, setIsSubscribed] = useState(true);
  const [savedContact, setSavedContact] = useState('vadaibhaskar123@gmail.com');
  const [savedQual, setSavedQual] = useState('Graduate');
  const [isUpdatingDetails, setIsUpdatingDetails] = useState(false);
  const [newQual, setNewQual] = useState('Graduate');
  const [newContact, setNewContact] = useState('vadaibhaskar123@gmail.com');

  const [toast, setToast] = useState<string | null>(null);

  // Sync state on mount
  useEffect(() => {
    const subStored = localStorage.getItem('dsc_compact_subscribed');
    const contactStored = localStorage.getItem('dsc_compact_contact');
    const qualStored = localStorage.getItem('dsc_compact_qualification');

    if (subStored !== null) {
      setIsSubscribed(subStored === 'true');
      if (contactStored) {
        setSavedContact(contactStored);
        setNewContact(contactStored);
      }
      if (qualStored) {
        setSavedQual(qualStored);
        setNewQual(qualStored);
      }
    } else {
      // Setup initial default requested details
      localStorage.setItem('dsc_compact_subscribed', 'true');
      localStorage.setItem('dsc_compact_contact', 'vadaibhaskar123@gmail.com');
      localStorage.setItem('dsc_compact_qualification', 'Graduate');
      setIsSubscribed(true);
      setSavedContact('vadaibhaskar123@gmail.com');
      setNewContact('vadaibhaskar123@gmail.com');
      setSavedQual('Graduate');
      setNewQual('Graduate');
    }
  }, []);

  const handleUpdatePreferences = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newContact.trim()) {
      alert('Please enter a valid Gmail ID or mobile number.');
      return;
    }
    localStorage.setItem('dsc_compact_subscribed', 'true');
    localStorage.setItem('dsc_compact_contact', newContact);
    localStorage.setItem('dsc_compact_qualification', newQual);
    
    setIsSubscribed(true);
    setSavedContact(newContact);
    setSavedQual(newQual);
    
    // Play subtle chime
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioContextClass) {
        const audioCtx = new AudioContextClass();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.frequency.setValueAtTime(659.25, audioCtx.currentTime); // E5
        gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.2);
      }
    } catch (_) {}

    setToast('Your alert profile & subscription qualifications updated successfully!');
    setTimeout(() => setToast(null), 3000);
  };

  const handleStopAlerts = () => {
    localStorage.removeItem('dsc_compact_subscribed');
    localStorage.removeItem('dsc_compact_contact');
    localStorage.removeItem('dsc_compact_qualification');
    setIsSubscribed(false);
    setSavedContact('');
    setNewContact('');
    
    setToast('Notifications deactivated. You have opted out of govt alerts successfully.');
    setTimeout(() => setToast(null), 3000);
  };

  const handleSubmitQuery = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !emailOrPhone || !message) {
      alert('Please fill in all the required support fields.');
      return;
    }

    setToast('Enquiry sent successfully! Chief Editor Vadai Bhaskar will review and reply within 12 hours.');
    setName('');
    setEmailOrPhone('');
    setMessage('');
    setTimeout(() => setToast(null), 4000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8" id="contact-support-container">
      {/* Toast Alert */}
      {toast && (
        <div className="fixed bottom-5 right-5 bg-slate-900 border-2 border-emerald-500 text-white px-5 py-3.5 rounded-xl shadow-2xl z-50 animate-bounce flex items-center space-x-3 max-w-sm">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <p className="text-xs font-bold leading-normal">{toast}</p>
        </div>
      )}

      {/* Hero Header */}
      <div className="bg-[#0B1528] rounded-2xl p-6 md:p-8 text-white relative overflow-hidden shadow-md border border-slate-800">
        <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-2xl pointer-events-none"></div>
        <div className="relative z-10 space-y-2">
          <span className="bg-[#1E57C3] text-[10px] font-black tracking-widest uppercase px-3 py-1 rounded-full text-blue-100">
            Official Help Center
          </span>
          <h2 className="text-2.5xl md:text-3xl font-black uppercase tracking-tight">
            Contact
          </h2>
          <p className="text-slate-300 text-xs md:text-sm">
            Manage your dynamic Govt Job Alert subscription profile or access official channels.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Card 1: Official Portal Identity & Email */}
        <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm space-y-4">
          <h3 className="text-sm font-black uppercase text-gray-900 tracking-wider flex items-center space-x-2 border-b border-gray-100 pb-2">
            <ShieldCheck className="w-4 h-4 text-[#1E57C3]" />
            <span>Portal Identity</span>
          </h3>

          <div className="space-y-3 text-xs font-medium text-gray-700">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
              <span className="text-slate-400 uppercase text-[9px] font-bold block">Website Portal Name</span>
              <span className="text-sm font-extrabold text-[#1E57C3]">Delta Sigma Careers</span>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
              <span className="text-slate-400 uppercase text-[9px] font-bold block">Official Support Email</span>
              <a href="mailto:deltasigmacarees@gmail.com" className="text-sm font-extrabold text-blue-600 hover:underline block break-all">
                deltasigmacarees@gmail.com
              </a>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
              <span className="text-slate-400 uppercase text-[9px] font-bold block">Chief Editor Office</span>
              <span className="text-xs font-bold text-gray-900">Vadai Bhaskar, Careers Analyst, India</span>
            </div>
          </div>
        </div>

        {/* Card 2: Interactive Alert Profile Settings ("Edit My Details After Add") */}
        <div className="bg-slate-900 text-white rounded-2xl border border-slate-800 p-5 shadow-sm space-y-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-20 h-20 bg-indigo-500/10 rounded-full blur-xl pointer-events-none"></div>
          
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-200 border-b border-slate-800 pb-2 flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>Manage My Govt Alerts</span>
          </h3>

          {isSubscribed ? (
            <div className="space-y-4">
              <div className="bg-emerald-950/25 border border-emerald-500/25 rounded-xl p-3 space-y-1.5">
                <div className="flex items-center space-x-1.5 text-emerald-400 font-bold text-[11px] uppercase tracking-wide">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Alert Status: Active</span>
                </div>
                <p className="text-[11px] text-slate-300">
                  You are subscribed to receive custom jobs posted at the <strong className="text-white uppercase font-black">{savedQual}</strong> level.
                </p>
                <p className="text-[11px] text-slate-400">
                  Deliver to: <strong className="text-white font-semibold">{savedContact}</strong>
                </p>
              </div>

              {/* Edit Form */}
              <form onSubmit={handleUpdatePreferences} className="space-y-3 pt-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Update My Preferences:</span>
                
                <div className="space-y-2">
                  <div className="flex flex-wrap gap-1">
                    {['10TH', '12TH', 'ITI', 'Diploma', 'Graduate', 'PG', 'PhD'].map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => setNewQual(q)}
                        className={`px-2 py-1 rounded text-[10px] font-extrabold uppercase transition-all ${
                          newQual === q
                            ? 'bg-[#1E57C3] text-white'
                            : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                        }`}
                      >
                        {q}
                      </button>
                    ))}
                  </div>

                  <input
                    type="text"
                    required
                    placeholder="New Mobile or Gmail"
                    value={newContact}
                    onChange={(e) => setNewContact(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-600 focus:border-[#1E57C3] outline-none font-medium"
                  />
                </div>

                <div className="flex gap-2 pt-1">
                  <button
                    type="submit"
                    className="flex-1 py-1.5 bg-[#1E57C3] hover:bg-blue-600 text-white text-[10px] font-black uppercase rounded-lg transition-all flex items-center justify-center space-x-1 cursor-pointer"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>Save Changes</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleStopAlerts}
                    className="py-1.5 px-3 bg-slate-950 hover:bg-rose-950/20 text-rose-400 border border-rose-900/40 text-[10px] font-extrabold uppercase rounded-lg transition-all flex items-center justify-center space-x-1 cursor-pointer"
                  >
                    <BellOff className="w-3 h-3" />
                    <span>Stop Alerts</span>
                  </button>
                </div>
              </form>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-[11px] text-slate-400 leading-relaxed">
                You do not have an active custom alert profile set. Create one instantly:
              </p>
              <form onSubmit={handleUpdatePreferences} className="space-y-3">
                <div className="flex flex-wrap gap-1">
                  {['10TH', '12TH', 'ITI', 'Diploma', 'Graduate', 'PG', 'PhD'].map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => setNewQual(q)}
                      className={`px-2.5 py-1 rounded text-[10px] font-bold uppercase transition-all ${
                        newQual === q ? 'bg-[#1E57C3] text-white' : 'bg-slate-950 text-slate-400 border border-slate-800'
                      }`}
                    >
                      {q}
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  required
                  placeholder="Enter Gmail or Mobile"
                  value={newContact}
                  onChange={(e) => setNewContact(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white outline-none focus:border-[#1E57C3]"
                />
                <button
                  type="submit"
                  className="w-full py-2 bg-gradient-to-r from-[#1E57C3] to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white text-xs font-black uppercase rounded-xl transition-all cursor-pointer shadow-md"
                >
                  Activate Custom Alerts
                </button>
              </form>
            </div>
          )}
        </div>

        {/* Follow Channels Widget with ALL requested social platforms */}
        <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm space-y-4">
          <h3 className="text-xs font-black uppercase text-gray-900 tracking-wider flex items-center space-x-2 border-b border-gray-100 pb-2">
            <HelpCircle className="w-4 h-4 text-indigo-600" />
            <span>Official Channels</span>
          </h3>
          
          <div className="grid grid-cols-2 gap-2 text-[11px] font-bold text-gray-700">
            <a href="https://www.youtube.com/@DeltaSigmaCareers" target="_blank" rel="noreferrer" className="flex items-center space-x-2 p-2 bg-red-50 hover:bg-red-100 text-red-600 border border-red-100 rounded-lg transition-colors">
              <Youtube className="w-4 h-4" />
              <span>YouTube</span>
            </a>
            <a href="https://chat.whatsapp.com/C0onunfvCkn3dIzn1tmd9k" target="_blank" rel="noreferrer" className="flex items-center space-x-2 p-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-600 border border-emerald-100 rounded-lg transition-colors">
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
            <a href="https://t.me/deltasigmacareer" target="_blank" rel="noreferrer" className="flex items-center space-x-2 p-2 bg-sky-50 hover:bg-sky-100 text-sky-600 border border-sky-100 rounded-lg transition-colors">
              <Send className="w-4 h-4" />
              <span>Telegram</span>
            </a>
            <a href="https://www.facebook.com/share/17gMTeav2U/" target="_blank" rel="noreferrer" className="flex items-center space-x-2 p-2 bg-blue-50 hover:bg-blue-100 text-blue-600 border border-blue-100 rounded-lg transition-colors">
              <Facebook className="w-4 h-4" />
              <span>Facebook</span>
            </a>
            <a href="https://www.instagram.com/deltasigmacareers" target="_blank" rel="noreferrer" className="flex items-center space-x-2 p-2 bg-pink-50 hover:bg-pink-100 text-pink-600 border border-pink-100 rounded-lg transition-colors col-span-2 justify-center">
              <Instagram className="w-4 h-4" />
              <span>Instagram Profile Page</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
