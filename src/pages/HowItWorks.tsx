import { motion } from 'motion/react';
import { 
  Database, 
  Cpu, 
  LineChart, 
  BellRing, 
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Layers
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

const steps = [
  {
    id: '01',
    title: 'Data Collection',
    description: 'Industrial-grade sensors are mounted to critical assets to monitor physical parameters like heat and vibration.',
    icon: Database,
    details: 'Supports vibrations, thermals, acoustic emissions, and current analysis.'
  },
  {
    id: '02',
    title: 'Edge Processing',
    description: 'Raw data is filtered and pre-processed at the edge to reduce noise and ensure high-speed threshold response.',
    icon: Cpu,
    details: 'Low-latency FFT analysis and peak extraction happen right at the machine level.'
  },
  {
    id: '03',
    title: 'Cloud Analysis',
    description: 'Processed data is streamed to our cloud platform where AI models perform complex failure pattern recognition.',
    icon: LineChart,
    details: 'Proprietary deep learning models trained on 10+ years of industrial datasets.'
  },
  {
    id: '04',
    title: 'Automated Response',
    description: 'The system triggers alerts, work orders, or even automated shutdowns based on failure probability.',
    icon: BellRing,
    details: 'Integration with SAP, Oracle, and Microsoft Dynamics for maintenance scheduling.'
  }
];

export default function HowItWorks() {
  return (
    <div className="bg-[#0A0A0C] min-h-screen pt-24 font-sans tracking-tight">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-blue-500 font-bold tracking-[0.4em] uppercase text-[10px] mb-4"
          >
            Architecture Workflow
          </motion.h2>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl font-black text-white sm:text-6xl mb-6 tracking-tighter uppercase leading-[0.9]"
          >
            From Raw Signal to <br /><span className="text-blue-500">Intelligence</span>
          </motion.h1>
        </div>

        {/* Steps Flowchart */}
        <div className="relative mt-32">
          <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-white/5 -translate-x-1/2 hidden lg:block" />

          <div className="space-y-24">
            {steps.map((step, index) => (
              <motion.div 
                key={step.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                className={cn(
                  "relative flex flex-col lg:flex-row items-center",
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                )}
              >
                <div className={cn(
                  "w-full lg:w-1/2 flex",
                  index % 2 === 0 ? "lg:justify-end lg:pr-20" : "lg:justify-start lg:pl-20"
                )}>
                  <div className={cn(
                    "bg-zinc-900/50 border border-white/5 p-10 rounded-[40px] shadow-sm hover:border-blue-500/30 transition-all group lg:max-w-md w-full backdrop-blur-md relative",
                    index % 2 === 0 ? "lg:text-right" : "lg:text-left"
                  )}>
                    <div className={cn(
                      "absolute top-6 text-4xl font-black text-white/5 pointer-events-none",
                      index % 2 === 0 ? "right-10" : "left-10"
                    )}>
                      {step.id}
                    </div>
                    <span className="text-[10px] font-bold text-blue-500 mb-2 block font-mono uppercase tracking-widest">{step.id}.NODE_STATUS: ACTIVE</span>
                    <h3 className="text-2xl font-bold text-white mb-6 uppercase tracking-tight">{step.title}</h3>
                    <p className="text-white/40 text-lg leading-relaxed mb-8">
                      {step.description}
                    </p>
                    <div className="p-5 bg-white/5 rounded-3xl border border-white/10 group-hover:border-blue-500/20 transition-all">
                       <p className="text-[10px] text-blue-400 font-mono tracking-tight uppercase leading-relaxed">{step.details}</p>
                    </div>
                  </div>
                </div>

                <div className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center p-4 bg-[#0A0A0C] z-10 hidden lg:flex">
                  <div className="w-14 h-14 bg-zinc-900 border border-white/10 rounded-2xl flex items-center justify-center shadow-2xl group-hover:border-blue-500 transition-all">
                     <step.icon className="h-6 w-6 text-white group-hover:text-blue-500 transition-colors" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Integration Architecture */}
        <div className="mt-48 pb-32">
          <div className="bg-gradient-to-br from-zinc-900/50 to-transparent border border-white/5 rounded-[48px] p-8 lg:p-20 relative overflow-hidden backdrop-blur-md">
            <div className="absolute top-0 right-0 p-12 opacity-10">
               <Layers className="h-64 w-64 text-white" />
            </div>
            <div className="lg:grid lg:grid-cols-12 lg:gap-24 items-center relative z-10">
               <div className="lg:col-span-6 mb-16 lg:mb-0">
                  <h2 className="text-blue-500 font-bold tracking-[0.4em] uppercase text-[10px] mb-4">Scalability Node</h2>
                  <h3 className="text-4xl font-black text-white sm:text-5xl uppercase tracking-tighter leading-[0.9] mb-8">Designed for <br />Enterprise Scale</h3>
                  <p className="text-lg text-white/40 mb-12 leading-relaxed max-w-lg">
                    Whether you're monitoring a single machine or a global network of factories, our architecture scales horizontally without performance degradation.
                  </p>
                  <div className="grid sm:grid-cols-2 gap-8">
                    {[
                      { text: 'Redundant sensor networks', icon: ShieldCheck },
                      { text: 'Auto-scaling infrastructure', icon: Layers },
                      { text: 'Global data replication', icon: Clock },
                      { text: 'Multi-tenant secure silos', icon: CheckCircle2 }
                    ].map((item) => (
                      <div key={item.text} className="flex items-center gap-4 text-white/60 font-medium group">
                        <item.icon className="h-5 w-5 text-blue-500 group-hover:scale-110 transition-transform" />
                        <span className="text-sm uppercase tracking-tight">{item.text}</span>
                      </div>
                    ))}
                  </div>
               </div>
               <div className="lg:col-span-6 relative group">
                  <div className="absolute -inset-2 bg-blue-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition duration-700"></div>
                  <div className="bg-black/40 p-4 rounded-[40px] border border-white/10 overflow-hidden shadow-2xl relative">
                     <img 
                        src="https://images.unsplash.com/photo-1558494949-ef010cbdcc51?auto=format&fit=crop&q=80&w=1000" 
                        alt="Server Infrastructure" 
                        className="rounded-[32px] w-full h-[450px] object-cover grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-1000"
                        referrerPolicy="no-referrer"
                     />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none"></div>
                     <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end">
                        <div className="text-[10px] font-mono text-white/40 uppercase tracking-widest px-3 py-1 bg-black/50 backdrop-blur-md rounded border border-white/5">ARCH_DC_WEST_02</div>
                        <div className="flex gap-1">
                           <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                           <div className="w-1.5 h-1.5 rounded-full bg-emerald-500/20"></div>
                        </div>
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
