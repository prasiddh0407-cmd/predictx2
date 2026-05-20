import { motion } from 'motion/react';
import { 
  Zap, Shield, BarChart2, Bell, Cpu, Link2, 
  Smartphone, Database, Lock, Search, Cloud, RefreshCw 
} from 'lucide-react';

const features = [
  {
    title: "Real-time Telemetry",
    description: "Stream high-frequency data from industrial sensors directly to your dashboard with ultra-low latency.",
    icon: RefreshCw,
    color: "bg-blue-500"
  },
  {
    title: "AI Failure Prediction",
    description: "Our proprietary machine learning algorithms analyze vibration and thermal patterns to predict mechanical fatigue.",
    icon: Zap,
    color: "bg-orange-500"
  },
  {
    title: "Automated Workflows",
    description: "Automatically trigger maintenance tickets in your ERP when the system detects a high probability of failure.",
    icon: Link2,
    color: "bg-green-500"
  },
  {
    title: "Edge Computing",
    description: "Process critical logic at the source to ensure immediate safety response even during network outages.",
    icon: Cpu,
    color: "bg-purple-500"
  },
  {
    title: "Historical Analysis",
    description: "Store years of high-resolution data to perform deep-dive root cause analysis on past performance.",
    icon: Database,
    color: "bg-cyan-500"
  },
  {
    title: "Enterprise Security",
    description: "End-to-end encryption for all data in transit and at rest, ensuring your industrial secrets stay safe.",
    icon: Lock,
    color: "bg-red-500"
  }
];

export default function Features() {
  return (
    <div className="bg-[#0A0A0C]">
      {/* Hero section */}
      <div className="relative py-24 bg-[#0A0A0C] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-black text-white sm:text-7xl tracking-tighter"
          >
            Capabilities for <br /><span className="text-blue-500">Next Industrial Era</span>
          </motion.h1>
          <motion.p 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.1 }}
            className="mt-8 max-w-3xl mx-auto text-xl text-white/50"
          >
            PredictX provides the comprehensive suite of tools required to transition from reactive to proactive maintenance models.
          </motion.p>
        </div>
      </div>

      {/* Feature Grid */}
      <div className="max-w-7xl mx-auto pb-24 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-zinc-900/50 border border-white/5 p-8 rounded-[32px] hover:bg-zinc-900 hover:border-blue-500/50 transition-all group"
            >
              <div className={cn("flex items-center justify-center h-14 w-14 rounded-2xl mb-8 shadow-lg", feature.color)}>
                <feature.icon className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 uppercase tracking-tight">{feature.title}</h3>
              <p className="text-white/40 text-lg leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Tech Stack Spotlight */}
      <div className="bg-[#0A0A0C] py-24 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-24 items-center">
            <div>
               <h2 className="text-blue-500 font-bold tracking-[0.4em] uppercase text-[10px] mb-4">Interoperability</h2>
               <h3 className="text-4xl font-black text-white sm:text-5xl tracking-tighter uppercase leading-[0.9] mb-8">Built on Open <br />Industrial Standards</h3>
               <p className="text-lg text-white/40 mb-12 leading-relaxed">
                We believe in interoperability. PredictX seamlessly integrates with your existing tech stack using industry-standard protocols.
               </p>
               <div className="grid grid-cols-2 gap-6">
                {[
                  { name: 'MQTT / AMQP', detail: 'Real-time protocol' },
                  { name: 'OPC UA', detail: 'Machine connectivity' },
                  { name: 'MODBUS', detail: 'Legacy support' },
                  { name: 'REST / GraphQL', detail: 'Cloud integration' },
                ].map((item) => (
                  <div key={item.name} className="flex flex-col border-l-2 border-blue-600 pl-4 group hover:bg-white/5 p-4 rounded-r-2xl transition-all cursor-default">
                    <span className="font-bold text-white uppercase tracking-tight">{item.name}</span>
                    <span className="text-[10px] text-white/20 font-mono uppercase tracking-widest">{item.detail}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-12 lg:mt-0 relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-600 to-cyan-400 rounded-3xl blur opacity-20 group-hover:opacity-30 transition"></div>
              <div className="relative bg-zinc-900 border border-white/10 p-8 rounded-3xl shadow-2xl overflow-hidden backdrop-blur-xl">
                 <div className="flex items-center gap-2 mb-10 border-b border-white/5 pb-4">
                    <div className="w-2 h-2 rounded-full bg-red-500/40"></div>
                    <div className="w-2 h-2 rounded-full bg-yellow-500/40"></div>
                    <div className="w-2 h-2 rounded-full bg-green-500/40"></div>
                    <div className="ml-auto text-[10px] text-white/20 font-mono tracking-tighter uppercase">Connection Stream: Active</div>
                 </div>
                 <div className="space-y-4 font-mono text-sm">
                    <div className="text-blue-500">{"{"}</div>
                    <div className="pl-4 text-white/40">"asset_id": "ST-9002",</div>
                    <div className="pl-4 text-white/40">"timestamp": "2024-05-19T18:15:35Z",</div>
                    <div className="pl-4">
                      <span className="text-white/40">"telemetry": </span>
                      <span className="text-orange-500">{"{"}</span>
                    </div>
                    <div className="pl-8 text-white/40">"vibration_rms": 0.42,</div>
                    <div className="pl-8 text-white/40">"temp_celsius": 48.5</div>
                    <div className="pl-4 text-orange-500">{"}"},</div>
                    <div className="pl-4">
                      <span className="text-white/40">"health_score": </span>
                      <span className="text-emerald-500">0.98</span>
                    </div>
                    <div className="text-blue-500">{"}"}</div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const cn = (...classes: string[]) => classes.filter(Boolean).join(' ');
