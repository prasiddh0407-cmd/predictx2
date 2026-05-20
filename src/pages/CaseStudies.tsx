import { motion } from 'motion/react';
import { 
  Building2, 
  Wind, 
  Ship, 
  ArrowRight,
  Quote,
  Star,
  Zap
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

const cases = [
  {
    company: "Global Motors Corp",
    sector: "Manufacturing",
    impact: "Saved $1.2M annually in emergency downtime repairs.",
    metric: "32% Improvement in OEE",
    icon: Building2,
    image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=800",
    quote: "Transitioning to PredictX allowed our maintenance team to stop 'fire-fighting' and start optimizing production quality."
  },
  {
    company: "Aeon Renewables",
    sector: "Energy",
    impact: "Extended wind turbine component life by 6.5 years on average.",
    metric: "45% Reduction in Site Visits",
    icon: Wind,
    image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=800",
    quote: "Being able to see structural vibration patterns in real-time changed our entire offshore logistics strategy."
  },
  {
    company: "DeepSea Logistics",
    sector: "Maritime",
    impact: "Achieved continuous operation during record shipping seasons.",
    metric: "99.98% Asset Availability",
    icon: Ship,
    image: "https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&q=80&w=800",
    quote: "Predictive monitoring isn't just a luxury for us anymore; it's a critical safety requirement for our high-stress assets."
  }
];

export default function CaseStudies() {
  return (
    <div className="bg-[#0A0A0C] min-h-screen pt-24 font-sans tracking-tight">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-end gap-12 mb-32 border-b border-white/5 pb-10">
          <div className="max-w-3xl">
            <h2 className="text-blue-500 font-bold tracking-[0.4em] uppercase text-[10px] mb-8 flex items-center gap-2">
               <Star className="h-3 w-3 fill-blue-500" /> Case_Studies_Repository
            </h2>
            <h1 className="text-5xl font-black text-white sm:text-7xl tracking-tighter uppercase leading-[0.9]">
              Proven Across Every <br /><span className="text-blue-500 italic">Heavy Industry</span>
            </h1>
          </div>
          <div className="pb-4">
             <p className="text-xl text-white/40 max-w-sm leading-relaxed">
                Global leaders trust PredictX to protect their most valuable physical investments.
             </p>
          </div>
        </div>

        {/* Stories List */}
        <div className="space-y-48 pb-32">
          {cases.map((cs, index) => (
            <motion.div 
              key={cs.company}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className={cn(
                "flex flex-col lg:items-center gap-16 lg:flex-row",
                index % 2 !== 0 ? "lg:flex-row-reverse" : ""
              )}
            >
              <div className="w-full lg:w-1/2">
                <div className="relative group overflow-hidden rounded-[56px] border border-white/10 bg-zinc-900/50">
                   <div className="absolute inset-0 bg-blue-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 blur-3xl rounded-full scale-150 pointer-events-none"></div>
                   <img 
                    src={cs.image} 
                    alt={cs.company}
                    className="relative w-full h-[550px] object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000 scale-105 group-hover:scale-100"
                    referrerPolicy="no-referrer"
                   />
                   <div className="absolute bottom-8 left-8 right-8 bg-black/60 backdrop-blur-xl p-8 rounded-[32px] border border-white/10 flex items-center justify-between shadow-2xl">
                      <div>
                        <div className="text-[10px] font-bold text-blue-500 uppercase tracking-widest mb-1 font-mono">{cs.sector}.NODE</div>
                        <div className="text-2xl font-black text-white tracking-tight">{cs.company}</div>
                      </div>
                      <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center">
                        <cs.icon className="h-6 w-6 text-white/40" />
                      </div>
                   </div>
                </div>
              </div>

              <div className="w-full lg:w-1/2 space-y-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-bold uppercase tracking-widest font-mono">
                  Impact_Report_Verified
                </div>
                <h3 className="text-4xl lg:text-5xl font-black text-white leading-none uppercase tracking-tighter">
                  {cs.impact}
                </h3>
                
                <div className="p-10 bg-zinc-900/50 rounded-[40px] border border-white/5 relative backdrop-blur-sm group hover:border-blue-500/20 transition-all">
                  <Quote className="absolute top-6 left-6 h-10 w-10 text-white/5 group-hover:text-blue-500/10 transition-colors" />
                  <p className="text-xl text-white/50 italic leading-relaxed relative z-10">
                    "{cs.quote}"
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-8 pt-4">
                  <div className="flex flex-col">
                     <span className="text-4xl font-black text-blue-500 tracking-tighter">{cs.metric}</span>
                     <span className="text-[10px] text-white/20 font-bold uppercase tracking-[0.3em] mt-2 font-mono">SIGNAL_IMPROVEMENT_DELTA</span>
                  </div>
                  <button className="flex items-center gap-3 text-white font-bold uppercase tracking-widest text-[10px] group bg-white/5 px-6 py-4 rounded-2xl hover:bg-white/10 transition-all border border-white/5">
                    View_Full_Dataset <ArrowRight className="h-4 w-4 text-blue-500 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Global Partners */}
        <div className="mt-32 pb-48 pt-24 border-t border-white/5 text-center">
            <h3 className="text-[10px] font-bold text-white/10 uppercase tracking-[0.5em] mb-20 font-mono">Global_Ecosystem_Partners</h3>
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-16 opacity-20 hover:opacity-100 transition-opacity duration-1000 select-none">
               {['TELSA', 'SHELL', 'MAERSK', 'GE_ION', 'SIEMENS'].map(brand => (
                 <div key={brand} className="text-sm font-black text-white flex items-center justify-center font-mono tracking-[0.2em]">
                   {brand}
                 </div>
               ))}
            </div>
        </div>
      </div>
    </div>
  );
}
