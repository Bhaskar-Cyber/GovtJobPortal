import React from 'react';
import { X, CheckCircle, Database, Bell, Loader2, Award, Mail, MapPin, Smartphone } from 'lucide-react';

interface RegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  localServerUrl: string;
}

const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Andaman and Nicobar Islands', 'Chandigarh', 'Dadra and Nagar Haveli and Daman and Diu', 
  'Delhi', 'Jammu and Kashmir', 'Ladakh', 'Lakshadweep', 'Puducherry'
];

export default function RegistrationModal({ isOpen, onClose, localServerUrl }: RegistrationModalProps) {
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [state, setState] = React.useState('');
  const [qualification, setQualification] = React.useState('Graduate');
  const [phone, setPhone] = React.useState('');
  const [tuning, setTuning] = React.useState('Same Day Alerts Only');
  const [alertChannels, setAlertChannels] = React.useState<string[]>(['email']);

  // Loading & status states
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [submitError, setSubmitError] = React.useState('');
  const [submitSuccess, setSubmitSuccess] = React.useState(false);
  const [registeredDate, setRegisteredDate] = React.useState('');

  if (!isOpen) return null;

  const handleChannelToggle = (ch: string) => {
    if (alertChannels.includes(ch)) {
      setAlertChannels(alertChannels.filter(item => item !== ch));
    } else {
      setAlertChannels([...alertChannels, ch]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError('');
    setSubmitSuccess(false);

    try {
      const response = await fetch(`${localServerUrl}/api/subscribe`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          qualification,
          tuning,
          alertChannels,
          phone,
          state
        })
      });

      const result = await response.json();
      if (response.ok) {
        setSubmitSuccess(true);
        // Save local mock registration state
        localStorage.setItem('dsc_alerts_subscribed', 'true');
        localStorage.setItem('dsc_registered_email', email);
        localStorage.setItem('dsc_registered_name', name);
        localStorage.setItem('dsc_registered_state', state);
        
        // Grab dynamic ISO/local date
        const todayStr = new Date().toLocaleDateString('en-IN', {
          day: '2-digit',
          month: 'long',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        });
        setRegisteredDate(todayStr);
      } else {
        setSubmitError(result.error || 'Failed to complete subscription registration.');
      }
    } catch (err) {
      setSubmitError('Failed to connect to the database server. Please verify your connection status.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm transition-opacity" id="alerts-registration-modal">
      <div className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl border border-gray-100 flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="p-6 bg-gradient-to-r from-[#0B1528] to-[#1E57C3] text-white flex justify-between items-center">
          <div className="space-y-1">
            <h2 className="text-lg font-black uppercase tracking-wide flex items-center space-x-2">
              <Database className="w-5 h-5 text-emerald-400" />
              <span>Official Alerts Registry</span>
            </h2>
            <p className="text-[11px] text-slate-300">Register to write your criteria directly to the live database</p>
          </div>
          <button 
            type="button" 
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/10 text-slate-300 hover:text-white transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {submitSuccess ? (
            <div className="text-center py-8 space-y-5 animate-fade-in" id="subscription-success-screen">
              <div className="w-16 h-16 bg-emerald-100 border border-emerald-300 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle className="w-9 h-9" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-extrabold text-slate-900 uppercase">Registration Successful!</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  Your profile details have been committed and indexed in our MySQL database schema.
                </p>
              </div>

              {/* Database Synced Badge Receipt */}
              <div className="bg-slate-50 p-5 rounded-2xl border border-gray-200 text-left space-y-2.5 max-w-md mx-auto text-xs">
                <div className="flex justify-between border-b border-gray-200 pb-2">
                  <span className="text-gray-500">Database Record Status</span>
                  <span className="text-emerald-600 font-extrabold uppercase text-[10px] tracking-wider">● ACTIVE_SYNCED</span>
                </div>
                <div className="grid grid-cols-2 gap-y-2.5 gap-x-4 pt-1.5">
                  <div>
                    <span className="text-gray-400 block text-[9px] uppercase font-bold">Aspirant Name</span>
                    <span className="font-bold text-gray-800">{name}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block text-[9px] uppercase font-bold">Email Address</span>
                    <span className="font-mono text-gray-800 break-all">{email}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block text-[9px] uppercase font-bold">Registered State</span>
                    <span className="font-bold text-indigo-600">{state || 'All India'}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block text-[9px] uppercase font-bold">Registered Date</span>
                    <span className="font-semibold text-gray-700">{registeredDate}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setName('');
                    setEmail('');
                    setState('');
                    setPhone('');
                    setSubmitSuccess(false);
                    onClose();
                  }}
                  className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all cursor-pointer shadow-md"
                >
                  Continue Browsing
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {submitError && (
                <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-600 text-xs font-bold">
                  ⚠️ {submitError}
                </div>
              )}

              {/* Name Field */}
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-extrabold tracking-wider text-slate-500 flex items-center space-x-1">
                  <span>Full Name</span>
                  <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">
                    <Database className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Bhaskar Vadai"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-slate-50 border border-gray-200 rounded-xl pl-10 pr-4 py-2.5 text-xs font-semibold text-slate-900 focus:bg-white focus:border-indigo-500 outline-none transition-all placeholder-slate-400"
                  />
                </div>
              </div>

              {/* Email Field */}
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-extrabold tracking-wider text-slate-500 flex items-center space-x-1">
                  <span>Email ID</span>
                  <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">
                    <Mail className="w-4 h-4" />
                  </span>
                  <input
                    type="email"
                    required
                    placeholder="e.g. vadaibhaskar123@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-50 border border-gray-200 rounded-xl pl-10 pr-4 py-2.5 text-xs font-semibold text-slate-900 focus:bg-white focus:border-indigo-500 outline-none transition-all placeholder-slate-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {/* Registered State Dropdown */}
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-extrabold tracking-wider text-slate-500 flex items-center space-x-1">
                    <span>Registered State</span>
                    <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">
                      <MapPin className="w-4 h-4" />
                    </span>
                    <select
                      required
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      className="w-full bg-slate-50 border border-gray-200 rounded-xl pl-10 pr-4 py-2.5 text-xs font-semibold text-slate-900 focus:bg-white focus:border-indigo-500 outline-none transition-all appearance-none cursor-pointer"
                    >
                      <option value="">-- Choose State --</option>
                      {INDIAN_STATES.map((st) => (
                        <option key={st} value={st}>{st}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Qualification Level */}
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-extrabold tracking-wider text-slate-500 flex items-center space-x-1">
                    <span>Qualification</span>
                    <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">
                      <Award className="w-4 h-4" />
                    </span>
                    <select
                      value={qualification}
                      onChange={(e) => setQualification(e.target.value)}
                      className="w-full bg-slate-50 border border-gray-200 rounded-xl pl-10 pr-4 py-2.5 text-xs font-semibold text-slate-900 focus:bg-white focus:border-indigo-500 outline-none transition-all appearance-none cursor-pointer"
                    >
                      <option value="Matriculation">Matriculation (10th)</option>
                      <option value="Higher Secondary">Higher Secondary (12th)</option>
                      <option value="Graduate">Graduate (Any Degree)</option>
                      <option value="Post Graduate">Post Graduate</option>
                      <option value="Diploma">Diploma Holder</option>
                      <option value="Engineering">B.Tech / B.E.</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Optional Phone */}
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-extrabold tracking-wider text-slate-500">
                  Phone Number (Optional for WhatsApp Sync)
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">
                    <Smartphone className="w-4 h-4" />
                  </span>
                  <input
                    type="tel"
                    placeholder="e.g. +91 98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-slate-50 border border-gray-200 rounded-xl pl-10 pr-4 py-2.5 text-xs font-semibold text-slate-900 focus:bg-white focus:border-indigo-500 outline-none transition-all placeholder-slate-400"
                  />
                </div>
              </div>

              {/* Delivery Channels */}
              <div className="space-y-2 pt-1.5">
                <label className="text-[10px] uppercase font-extrabold tracking-wider text-slate-500 block">
                  Alert Delivery Channels
                </label>
                <div className="flex items-center gap-4">
                  <label className="flex items-center space-x-2 text-xs font-semibold text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={alertChannels.includes('email')}
                      onChange={() => handleChannelToggle('email')}
                      className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 w-4 h-4"
                    />
                    <span>Email Digest</span>
                  </label>
                  <label className="flex items-center space-x-2 text-xs font-semibold text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={alertChannels.includes('whatsapp')}
                      onChange={() => handleChannelToggle('whatsapp')}
                      className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 w-4 h-4"
                    />
                    <span>WhatsApp Ping</span>
                  </label>
                  <label className="flex items-center space-x-2 text-xs font-semibold text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={alertChannels.includes('sms')}
                      onChange={() => handleChannelToggle('sms')}
                      className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 w-4 h-4"
                    />
                    <span>SMS Broadcast</span>
                  </label>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-extrabold text-xs uppercase tracking-widest rounded-xl transition-all shadow-md flex items-center justify-center space-x-1.5 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed mt-4"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Writing to MySQL Database...</span>
                  </>
                ) : (
                  <>
                    <Database className="w-4 h-4" />
                    <span>Register Credentials to DB</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>

        {/* Modal Footer Info */}
        <div className="bg-slate-50 p-4 border-t border-gray-100 text-center">
          <p className="text-[10px] text-gray-400 font-mono">
            Every submission triggers automatic DB commit on port 3306.
          </p>
        </div>
      </div>
    </div>
  );
}
