import { motion } from 'motion/react';
import { 
  TrendingDown, 
  ShieldAlert, 
  Clock, 
  Leaf, 
  CheckCircle2, 
  ArrowUpRight,
  Zap
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from 'recharts';
import { cn } from '@/src/lib/utils';

const comparisonData = [
  { name: 'MAINTENANCE_COST', traditional: 100, predictx: 65 },
  { name: 'ASSET_LIFESPAN', traditional: 70, predictx: 95 },
  { name: 'EMPLOYEE_HOURS', traditional: 85, predictx: 40 },
  { name: 'DATA_INSIGHTS', traditional: 15, predictx: 98 },
];

export default function Benefits() {
  return (
    <div className="bg-[#0A0A0C] min-h-screen pt-24 font-sans tracking-tight">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-24 max-w-4xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-blue-500 font-bold tracking-[0.4em] uppercase text-[10px] mb-4"
          >
            System Impact
          </motion.h2>
          <h1 className="text-5xl font-black text-white sm:text-7xl mb-8 tracking-tighter uppercase leading-[0.9]">
            The ROI of <br /><span className="text-blue-500">Intelligence</span>
          </h1>
          <p className="text-xl text-white/40 max-w-2xl mx-auto leading-relaxed">
            Traditional maintenance models are broken. We provide a paradigm shift in how industrial assets are managed, valued, and sustained.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-24">
          {[
            {
              title: "Cost Reduction",
              desc: "Save up to 35% on annual maintenance budgets by eliminating unnecessary service intervals.",
              icon: TrendingDown,
              color: "text-red-400",
              border: "group-hover:border-red-500/30"
            },
            {
              title: "Risk Mitigation",
              desc: "Prevent equipment failure and expensive environmental incidents through 24/7 watch.",
              icon: ShieldAlert,
              color: "text-orange-400",
              border: "group-hover:border-orange-500/30"
            },
            {
              title: "Maximized Uptime",
              desc: "Identify small issues before they snowball into plant-wide production halts.",
              icon: Clock,
              color: "text-blue-400",
              border: "group-hover:border-blue-500/30"
            },
            {
              title: "Sustainability",
              desc: "Extend asset life by up to 25%, drastically reducing the carbon footprint of manufacturing.",
              icon: Leaf,
              color: "text-emerald-400",
              border: "group-hover:border-emerald-500/30"
            }
          ].map((benefit, idx) => (
            <motion.div 
               key={benefit.title}
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               transition={{ delay: idx * 0.1 }}
               viewport={{ once: true }}
               className={cn("bg-zinc-900/50 p-10 rounded-[40px] border border-white/5 backdrop-blur-sm transition-all group", benefit.border)}
            >
              <div className="inline-flex p-4 rounded-2xl mb-8 bg-white/5 border border-white/10 group-hover:scale-110 transition-transform">
                <benefit.icon className={cn("h-6 w-6", benefit.color)} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 uppercase tracking-tight leading-none">{benefit.title}</h3>
              <p className="text-white/40 leading-relaxed text-sm">
                {benefit.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Comparison Section (Bento Module) */}
        <div className="bg-zinc-900/50 rounded-[56px] p-8 lg:p-20 border border-white/5 backdrop-blur-xl mb-32 group hover:border-blue-500/20 transition-all overflow-hidden relative">
          <div className="absolute top-0 right-0 p-10 flex gap-4 text-white/5 pointer-events-none group-hover:opacity-20 transition-opacity">
             <Zap className="h-64 w-64" />
          </div>
          <div className="lg:grid lg:grid-cols-2 lg:gap-24 items-center">
             <div className="relative z-10">
                <h2 className="text-4xl font-black text-white mb-10 tracking-tighter uppercase leading-none">Competitive <br /><span className="text-blue-500">Advantage</span></h2>
                <div className="space-y-6 mb-12">
                  {[
                    "Stop guessing, start knowing",
                    "Condition-based scheduling",
                    "Remote expert oversight sync",
                    "Automated compliance trail"
                  ].map((line) => (
                    <div key={line} className="flex items-center gap-4 text-sm font-medium text-white/60 uppercase tracking-tight">
                       <div className="w-5 h-5 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                          <CheckCircle2 className="h-3 w-3 text-blue-500 shrink-0" />
                       </div>
                       {line}
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-12 border-t border-white/5 pt-10">
                   <div>
                     <div className="text-5xl font-black text-white tracking-tighter">40%</div>
                     <div className="text-[10px] text-blue-500 font-bold uppercase tracking-[0.2em] mt-1 font-mono">REPAIR_LATENCY_REV</div>
                   </div>
                   <div>
                     <div className="text-5xl font-black text-white tracking-tighter">10x</div>
                     <div className="text-[10px] text-blue-500 font-bold uppercase tracking-[0.2em] mt-1 font-mono">SIGNAL_RESOLUTION</div>
                   </div>
                </div>
             </div>
             
             <div className="mt-16 lg:mt-0 h-[450px] relative">
                <div className="absolute -inset-8 bg-blue-500/10 blur-[80px] rounded-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
                <div className="relative h-full bg-black/40 rounded-[32px] border border-white/10 p-10 group-hover:border-blue-500/20 transition-all flex flex-col">
                  <h3 className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] mb-12 flex items-center justify-between">
                     Performance Index <ArrowUpRight className="h-4 w-4 text-blue-500" />
                  </h3>
                  <div className="flex-grow">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={comparisonData} layout="vertical" barSize={10} margin={{ left: -20 }}>
                        <XAxis type="number" hide />
                        <YAxis dataKey="name" type="category" width={140} tick={{ fontSize: 9, fontWeight: 700, fill: 'rgba(255,255,255,0.4)', fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} />
                        <Tooltip cursor={{ fill: 'rgba(255,255,255,0.02)' }} contentStyle={{ backgroundColor: '#000', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', fontSize: '10px' }} />
                        <Bar dataKey="traditional" fill="rgba(255,255,255,0.05)" radius={[0, 4, 4, 0]} name="Baseline" />
                        <Bar dataKey="predictx" fill="#3b82f6" radius={[0, 4, 4, 0]} name="PredictX" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex justify-center gap-8 text-[10px] font-bold mt-8 font-mono uppercase tracking-widest">
                     <div className="flex items-center gap-2 text-white/20">
                        <div className="w-2 h-2 bg-white/10 rounded-full" /> Traditional
                     </div>
                     <div className="flex items-center gap-2 text-blue-500">
                        <div className="w-2 h-2 bg-blue-500 rounded-full" /> PredictX
                     </div>
                  </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
