import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Send, 
  MapPin, 
  Phone, 
  Mail, 
  MessageSquare, 
  Globe,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTimeout(() => {
      setIsSubmitted(true);
      setFormData({ name: '', email: '', company: '', message: '' });
    }, 1000);
  };

  return (
    <div className="bg-[#0A0A0C] min-h-screen py-24 font-sans tracking-tight">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto mb-20 text-center">
           <h1 className="text-5xl font-black text-white sm:text-7xl mb-8 tracking-tighter uppercase">
             System <span className="text-blue-500">Inquiry</span>
           </h1>
           <p className="text-xl text-white/40 max-w-2xl mx-auto">
             Connect with our engineering terminal to discuss your specific industrial monitoring requirements.
           </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
           <div className="lg:col-span-5 space-y-6">


              <div className="bg-blue-600 p-8 rounded-[32px] shadow-2xl shadow-blue-500/20 text-white relative overflow-hidden group">
                 <Globe className="absolute -bottom-8 -right-8 h-40 w-40 text-white/10 group-hover:scale-110 transition-transform duration-700" />
                 <h3 className="text-xl font-bold mb-4 relative z-10 uppercase tracking-tighter">Global Node</h3>
                 <p className="text-blue-100 mb-8 relative z-10 leading-relaxed font-medium">
                    Technical account managers available across 12 time zones for critical window support.
                 </p>
                 <div className="flex items-center gap-3 relative z-10 font-mono text-[10px] tracking-widest">
                    <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    STATUS: SYNC_READY
                 </div>
              </div>
           </div>

           <div className="lg:col-span-7">
              <div className="bg-zinc-900/50 border border-white/5 p-8 md:p-12 rounded-[40px] relative backdrop-blur-md">
                 <AnimatePresence mode="wait">
                   {!isSubmitted ? (
                     <motion.form 
                       key="form"
                       initial={{ opacity: 0 }}
                       animate={{ opacity: 1 }}
                       exit={{ opacity: 0, scale: 0.95 }}
                       onSubmit={handleSubmit}
                       className="space-y-6"
                     >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                           <div className="space-y-2">
                             <label className="text-[10px] font-bold text-white/20 uppercase tracking-[0.2em] ml-1">Identity</label>
                             <input 
                              required
                              type="text" 
                              placeholder="Alex Chen"
                              className="w-full bg-white/5 border border-white/10 focus:border-blue-500 rounded-2xl p-4 transition-all outline-none text-white font-medium"
                              value={formData.name}
                              onChange={(e) => setFormData({...formData, name: e.target.value})}
                             />
                           </div>
                           <div className="space-y-2">
                             <label className="text-[10px] font-bold text-white/20 uppercase tracking-[0.2em] ml-1">Comm_Channel</label>
                             <input 
                              required
                              type="email" 
                              placeholder="alex@company.com"
                              className="w-full bg-white/5 border border-white/10 focus:border-blue-500 rounded-2xl p-4 transition-all outline-none text-white font-medium"
                              value={formData.email}
                              onChange={(e) => setFormData({...formData, email: e.target.value})}
                             />
                           </div>
                        </div>
                        
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-white/20 uppercase tracking-[0.2em] ml-1">Org_Context</label>
                          <input 
                           required
                           type="text" 
                           placeholder="Industrial Dynamics Inc."
                           className="w-full bg-white/5 border border-white/10 focus:border-blue-500 rounded-2xl p-4 transition-all outline-none text-white font-medium"
                           value={formData.company}
                           onChange={(e) => setFormData({...formData, company: e.target.value})}
                          />
                        </div>

                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-white/20 uppercase tracking-[0.2em] ml-1">Request_Brief</label>
                          <textarea 
                           required
                           rows={5}
                           placeholder="Initialize project parameters..."
                           className="w-full bg-white/5 border border-white/10 focus:border-blue-500 rounded-2xl p-4 transition-all outline-none text-white font-medium resize-none"
                           value={formData.message}
                           onChange={(e) => setFormData({...formData, message: e.target.value})}
                          />
                        </div>

                        <button 
                         type="submit"
                         className="w-full bg-white text-black font-bold py-5 rounded-2xl flex items-center justify-center gap-3 transition-all transform hover:bg-zinc-200 active:scale-[0.98]"
                        >
                           Send Inquiry <Send className="h-5 w-5" />
                        </button>
                     </motion.form>
                   ) : (
                     <motion.div 
                       key="success"
                       initial={{ opacity: 0, scale: 0.9 }}
                       animate={{ opacity: 1, scale: 1 }}
                       className="py-20 text-center space-y-6"
                     >
                        <div className="w-20 h-20 bg-emerald-500/10 border border-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-8">
                           <CheckCircle2 className="h-10 w-10 text-emerald-500" />
                        </div>
                        <h2 className="text-4xl font-extrabold text-white uppercase tracking-tighter">Transmit Stable</h2>
                        <p className="text-lg text-white/40 max-w-sm mx-auto">
                          Inquiry cached. Systems engineer will contact within 4 business cycles.
                        </p>
                        <button 
                          onClick={() => setIsSubmitted(false)}
                          className="text-blue-500 font-bold hover:underline underline-offset-4 pt-8 block mx-auto uppercase tracking-widest text-xs"
                        >
                          New_Session
                        </button>
                     </motion.div>
                   )}
                 </AnimatePresence>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
