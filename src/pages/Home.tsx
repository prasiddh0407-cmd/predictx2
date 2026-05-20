import { motion } from 'motion/react';
import { 
  ArrowRight, ShieldCheck, Zap, BarChart3, 
  Clock, Settings, Users, Activity, RefreshCw 
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/src/lib/utils';

const features = [
  {
    name: 'Real-time Monitoring',
    description: 'Track sensor data in real-time with millisecond precision across all your industrial assets.',
    icon: Clock,
  },
  {
    name: 'Predictive Analytics',
    description: 'Advanced AI models predict potential failures before they happen, saving thousands in repair costs.',
    icon: Zap,
  },
  {
    name: 'Condition-based Alerts',
    description: 'Get instant notifications via SMS, email, or Slack when sensors cross predefined safety thresholds.',
    icon: ShieldCheck,
  },
  {
    name: 'Performance Optimization',
    description: 'Analyze historical data to identify bottlenecks and optimize the performance of your machinery.',
    icon: BarChart3,
  },
];

export default function Home() {
  return (
    <div className="flex flex-col bg-[#0A0A0C]">
      {/* Hero Section */}
      <section className="relative py-24 lg:py-40 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-center">
            <div className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-7 lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 text-emerald-400 text-[10px] font-mono border border-emerald-500/20 rounded-full mb-8"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                SYSTEM ACTIVE: V4.2.0
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-5xl font-black text-white sm:text-6xl md:text-7xl tracking-tighter leading-[0.9]"
              >
                PREDICT <br />
                <span className="text-blue-500">IOT SCALE</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mt-8 text-xl text-white/60 max-w-xl leading-relaxed"
              >
                Industrial-grade predictive maintenance terminal. Stream sensor telemetry, process failures at the edge, and optimize asset longevity.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-12 flex flex-wrap gap-4 sm:justify-center lg:justify-start"
              >
                <Link
                  to="/dashboard"
                  className="px-8 py-3 bg-white text-black text-sm font-bold rounded-full hover:bg-zinc-200 transition-all shadow-[0_0_30px_rgba(255,255,255,0.1)]"
                >
                  Enter Terminal
                </Link>
                <Link
                  to="/features"
                  className="px-8 py-3 bg-white/5 border border-white/10 text-white text-sm font-bold rounded-full hover:bg-white/10 transition-all"
                >
                  Tech Capabilities
                </Link>
              </motion.div>
            </div>
            
            <div className="mt-16 lg:mt-0 lg:col-span-5">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
                className="bg-zinc-900/50 border border-white/10 rounded-[40px] p-8 backdrop-blur-xl relative group"
              >
                <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-[40px] blur opacity-20 group-hover:opacity-40 transition" />
                <div className="relative">
                  <div className="flex justify-between items-center mb-8 pb-4 border-b border-white/5">
                    <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Global Telemetry Data</span>
                    <RefreshCw className="h-4 w-4 text-blue-500 animate-spin-slow" />
                  </div>
                  <div className="space-y-6">
                    {[
                      { l: 'Asset Load', v: '82%', c: 'text-emerald-400' },
                      { l: 'Temperature', v: '42.8°C', c: 'text-orange-400' },
                      { l: 'Throughput', v: '1.4GB/s', c: 'text-blue-400' }
                    ].map(m => (
                      <div key={m.l} className="flex justify-between items-end">
                        <span className="text-sm font-medium text-white/60">{m.l}</span>
                        <span className={cn("text-2xl font-mono font-bold", m.c)}>{m.v}</span>
                      </div>
                    ))}
                    <div className="pt-4 grid grid-cols-5 gap-2">
                      {Array.from({ length: 15 }).map((_, i) => (
                        <div key={i} className={cn("h-4 rounded-sm", i % 3 === 0 ? "bg-blue-500/40" : "bg-white/5")} />
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
        {/* Background elements */}
        <div className="absolute top-0 right-0 -z-10 translate-x-1/2 -translate-y-1/2 opacity-10">
          <svg width="800" height="800" fill="none" viewBox="0 0 800 800">
            <defs>
              <pattern id="837c3a70-6d3a-4467-bc13-8182dca91090" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                <rect x="0" y="0" width="4" height="4" className="text-gray-200" fill="currentColor" />
              </pattern>
            </defs>
            <rect width="800" height="800" fill="url(#837c3a70-6d3a-4467-bc13-8182dca91090)" />
          </svg>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-blue-600/10 border-y border-white/5 py-12 backdrop-blur-sm relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-black text-white tracking-tighter">99.9%</div>
              <div className="text-blue-500 mt-2 text-[10px] uppercase tracking-[0.2em] font-bold font-mono">Uptime_Guaranteed</div>
            </div>
            <div>
              <div className="text-4xl font-black text-white tracking-tighter">30%</div>
              <div className="text-blue-500 mt-2 text-[10px] uppercase tracking-[0.2em] font-bold font-mono">Cost_Reduction</div>
            </div>
            <div>
              <div className="text-4xl font-black text-white tracking-tighter">2.5k+</div>
              <div className="text-blue-500 mt-2 text-[10px] uppercase tracking-[0.2em] font-bold font-mono">Assets_Monitored</div>
            </div>
            <div>
              <div className="text-4xl font-black text-white tracking-tighter">&lt;10ms</div>
              <div className="text-blue-500 mt-2 text-[10px] uppercase tracking-[0.2em] font-bold font-mono">Data_Latency</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-[#0A0A0C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <h2 className="text-blue-500 font-bold tracking-[0.4em] uppercase text-[10px] mb-4">Core Ecosystem</h2>
            <p className="text-4xl font-black text-white sm:text-5xl tracking-tighter uppercase leading-[0.9]">Everything you need for <br /><span className="text-white/20 hover:text-white transition-colors cursor-default">Smart Maintenance</span></p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map((feature, index) => (
              <motion.div
                key={feature.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-zinc-900/50 p-8 rounded-[32px] border border-white/5 hover:border-blue-500/30 transition-all group backdrop-blur-sm"
              >
                <div className="w-12 h-12 bg-blue-500/10 border border-blue-500/20 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-blue-500 transition-colors">
                  <feature.icon className="h-6 w-6 text-blue-500 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-white mb-4 uppercase tracking-tight">{feature.name}</h3>
                <p className="text-white/40 leading-relaxed text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#0A0A0C]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-zinc-900/50 border border-white/10 rounded-[40px] overflow-hidden backdrop-blur-xl relative">
            <div className="px-6 py-12 md:px-12 md:py-16 lg:grid lg:grid-cols-2 lg:gap-16 items-center">
              <div>
                <h2 className="text-4xl font-black text-white sm:text-5xl uppercase tracking-tighter leading-none mb-6">Ready to maximize your <br /><span className="text-blue-500">Asset ROA?</span></h2>
                <p className="text-lg text-white/40 mb-10 leading-relaxed max-w-lg">
                  Join hundreds of industrial leaders who have already transformed their operation with PredictX. Get a real-time view of your asset health today.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                   <Link to="/contact" className="inline-flex items-center justify-center px-8 py-3 bg-white text-black text-sm font-bold rounded-full hover:bg-zinc-200 transition-all shadow-[0_0_30px_rgba(255,255,255,0.1)]">
                     Contact Sales
                   </Link>
                   <Link to="/dashboard" className="inline-flex items-center justify-center px-8 py-3 bg-white/5 border border-white/10 text-white text-sm font-bold rounded-full hover:bg-white/10 transition-all group">
                     Open Terminal <Activity className="ml-2 h-4 w-4 text-blue-500 group-hover:animate-pulse" />
                   </Link>
                </div>
              </div>
              <div className="mt-16 lg:mt-0 grid grid-cols-2 gap-4">
                 {[
                   { label: 'Secure', icon: ShieldCheck },
                   { label: 'Fast', icon: Zap },
                   { label: 'Reliable', icon: Settings },
                   { label: 'Scaling', icon: Users }
                 ].map(item => (
                   <div key={item.label} className="p-8 bg-black/40 rounded-3xl border border-white/5 text-center group hover:border-blue-500/20 transition-all">
                      <item.icon className="h-8 w-8 text-blue-500 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                      <div className="text-[10px] text-white/40 uppercase tracking-[0.3em] font-bold font-mono">{item.label}</div>
                   </div>
                 ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
