import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area, Legend 
} from 'recharts';
import { 
  Activity, Thermometer, Zap, Waves, AlertTriangle, Download, Filter, Search,
  Bell, CheckCircle2, Info, MoreVertical, RefreshCw, Settings
} from 'lucide-react';
import { generateInitialData, getNextReading, checkAlerts, SensorReading, Alert } from '../utils/mockData';
import { cn } from '@/src/lib/utils';

export default function Dashboard() {
  const [data, setData] = useState<SensorReading[]>(() => generateInitialData(50));
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [isLive, setIsLive] = useState(true);
  const [filterType, setFilterType] = useState<'all' | 'temperature' | 'vibration' | 'current'>('all');
  const [timeWindow, setTimeWindow] = useState(20);

  // Simulation loop
  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(() => {
      setData(prev => {
        const next = getNextReading(prev[prev.length - 1]);
        const newAlert = checkAlerts(next);
        if (newAlert) {
          setAlerts(cur => [newAlert, ...cur].slice(0, 10));
        }
        const newData = [...prev.slice(1), next];
        return newData;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [isLive]);

  const latestReading = data[data.length - 1];

  const failurePrediction = useMemo(() => {
    // Simulated prediction logic based on current readings
    let probability = 0;
    if (latestReading.vibration > 0.6) probability += (latestReading.vibration - 0.6) * 100;
    if (latestReading.temperature > 70) probability += (latestReading.temperature - 70) * 2;
    if (latestReading.current > 15) probability += (latestReading.current - 15) * 5;
    
    // Normalize and add some variation
    const finalProb = Math.min(99, Math.max(2, probability + (Math.random() * 5)));
    const timeToFail = Math.max(12, Math.floor(200 - (finalProb * 1.5)));
    
    return {
      probability: finalProb,
      timeToFail,
      confidence: 88 + (Math.random() * 8),
      status: finalProb > 40 ? 'HIGH RISK' : finalProb > 15 ? 'ELEVATED' : 'STABLE'
    };
  }, [latestReading]);

  const filteredData = useMemo(() => {
    return data.slice(-timeWindow);
  }, [data, timeWindow]);

  const exportToCSV = () => {
    const headers = 'Timestamp,Temperature,Vibration,Current\n';
    const rows = data.map(r => `${r.timestamp},${r.temperature},${r.vibration},${r.current}`).join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `predictx_sensor_data_${new Date().toISOString()}.csv`;
    a.click();
  };

  const getMetricColor = (type: string) => {
    switch(type) {
      case 'temperature': return 'text-blue-400';
      case 'vibration': return 'text-orange-400';
      case 'current': return 'text-emerald-400';
      default: return 'text-white';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-sans bg-[#0A0A0C]">
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 pb-4 border-b border-white/10 gap-4">
        <div className="flex items-center gap-3">
           <Activity className="text-blue-500 h-6 w-6" />
           <h1 className="text-xl font-black uppercase tracking-tighter">Terminal <span className="text-blue-500">A-102</span></h1>
           <span className="bg-emerald-500/10 text-emerald-400 text-[10px] font-mono px-2 py-0.5 border border-emerald-500/20 rounded">SYNC ACTIVE</span>
        </div>
        <div className="flex flex-wrap items-center gap-6">
           <div className="flex bg-white/5 p-1 rounded-lg border border-white/10">
              {(['all', 'temperature', 'vibration', 'current'] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => setFilterType(type)}
                  className={cn(
                    "px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-md transition-all",
                    filterType === type ? "bg-blue-600 text-white" : "text-white/40 hover:text-white"
                  )}
                >
                  {type}
                </button>
              ))}
           </div>
           
           <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold text-white/20 uppercase tracking-widest">Window</span>
              <select 
                value={timeWindow} 
                onChange={(e) => setTimeWindow(Number(e.target.value))}
                className="bg-white/5 border border-white/10 text-white text-[10px] font-bold uppercase p-1 rounded outline-none appearance-none cursor-pointer"
              >
                <option value={10}>10_CYC</option>
                <option value={20}>20_CYC</option>
                <option value={50}>50_CYC</option>
              </select>
           </div>

           <button onClick={exportToCSV} className="text-[10px] font-bold uppercase tracking-widest text-white/40 hover:text-white transition-colors flex items-center gap-2">
             <Download className="h-3 w-3" /> Export_LOGS
           </button>
           <button onClick={() => setIsLive(!isLive)} className="text-[10px] font-bold uppercase tracking-widest text-blue-500 flex items-center gap-2">
             <div className={cn("w-1.5 h-1.5 rounded-full", isLive ? "bg-blue-500 animate-pulse" : "bg-white/20")} />
             {isLive ? 'FEED_LIVE' : 'FEED_PAUSED'}
           </button>
        </div>
      </div>

      {/* Main Bento Grid */}
      <div className="grid grid-cols-12 gap-4 lg:grid-rows-6">
        
        {/* Main Chart: Row 1-4, Col 1-8 */}
        <div className="col-span-12 lg:col-span-8 lg:row-span-4 bg-zinc-900/50 border border-white/5 rounded-3xl p-6 relative overflow-hidden backdrop-blur-sm group hover:border-blue-500/20 transition-all">
           <div className="flex justify-between items-start mb-8">
              <div>
                <h3 className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] mb-1">Predictive Telemetry Trend</h3>
                <div className="text-4xl font-black font-mono tracking-tighter">
                  {filterType === 'all' || filterType === 'temperature' ? (
                    <>{latestReading.temperature.toFixed(1)} <span className="text-xs text-blue-500 font-normal align-top">CELSIUS</span></>
                  ) : filterType === 'vibration' ? (
                    <>{latestReading.vibration.toFixed(2)} <span className="text-xs text-orange-500 font-normal align-top">G-FORCE</span></>
                  ) : (
                    <>{latestReading.current.toFixed(1)} <span className="text-xs text-emerald-500 font-normal align-top">AMPS</span></>
                  )}
                </div>
              </div>
              <div className="flex gap-1">
                 <div className="w-1 h-1 rounded-full bg-blue-500" />
                 <div className="w-1 h-1 rounded-full bg-blue-500/20" />
                 <div className="w-1 h-1 rounded-full bg-blue-500/20" />
              </div>
           </div>
           
           <div className="h-[340px] md:h-[400px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={filteredData}>
                  <defs>
                    <linearGradient id="colorChart" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorVibe" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f97316" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="timestamp" hide />
                  <YAxis domain={['auto', 'auto']} hide />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#18181b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                    itemStyle={{ color: '#3b82f6', fontWeight: 'bold' }}
                    labelStyle={{ display: 'none' }}
                  />
                  {(filterType === 'all' || filterType === 'temperature') && (
                    <Area type="monotone" dataKey="temperature" stroke="#3b82f6" strokeWidth={3} fill="url(#colorChart)" animationDuration={1000} />
                  )}
                  {(filterType === 'all' || filterType === 'vibration') && (
                    <Area type="monotone" dataKey="vibration" stroke="#f97316" strokeWidth={3} fill="url(#colorVibe)" animationDuration={1000} />
                  )}
                  {(filterType === 'all' || filterType === 'current') && (
                    <Area type="monotone" dataKey="current" stroke="#10b981" strokeWidth={2} fill="transparent" strokeDasharray="5 5" animationDuration={1000} />
                  )}
                </AreaChart>
              </ResponsiveContainer>
           </div>
        </div>

        {/* Metrics Grid: Row 1-2, Col 9-12 */}
        <div className="col-span-12 lg:col-span-4 lg:row-span-2 bg-zinc-900/50 border border-white/5 rounded-3xl p-6 hover:border-blue-500/20 transition-all">
           <h3 className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] mb-6">Core Telemetry</h3>
           <div className="grid grid-cols-2 gap-8">
              <div>
                 <div className="text-[10px] text-white/40 mb-1 flex items-center gap-1"><Waves className="h-2 w-2" /> Vibration</div>
                 <div className="text-2xl font-mono text-orange-400 font-bold">{latestReading.vibration.toFixed(2)}g</div>
                 <div className="mt-2 w-full bg-white/5 h-1 rounded-full overflow-hidden">
                    <motion.div 
                      className="bg-orange-400 h-full" 
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(100, latestReading.vibration * 100)}%` }}
                    />
                 </div>
              </div>
              <div>
                 <div className="text-[10px] text-white/40 mb-1 flex items-center gap-1"><Zap className="h-2 w-2" /> Current</div>
                 <div className="text-2xl font-mono text-emerald-400 font-bold">{latestReading.current.toFixed(1)}A</div>
                 <div className="mt-2 w-full bg-white/5 h-1 rounded-full overflow-hidden">
                    <motion.div 
                      className="bg-emerald-400 h-full" 
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(100, latestReading.current * 5)}%` }}
                    />
                 </div>
              </div>
           </div>
        </div>

        {/* Alerts: Row 3-6, Col 9-12 */}
        <div className="col-span-12 lg:col-span-4 lg:row-span-4 bg-zinc-900/50 border border-white/5 rounded-3xl p-6 flex flex-col hover:border-blue-500/20 transition-all overflow-hidden">
           <div className="flex justify-between items-center mb-6">
              <h3 className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em]">Signal Alerts</h3>
              {alerts.length > 0 && <span className="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded animate-pulse">ACTIVE</span>}
           </div>
           <div className="flex-grow space-y-3 overflow-y-auto pr-2 custom-scrollbar">
              <AnimatePresence initial={false}>
                {alerts.length > 0 ? (
                  alerts.map((alert) => (
                    <motion.div
                      key={alert.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className={cn(
                        "p-3 rounded-xl border-l-2 backdrop-blur-sm",
                        alert.type === 'critical' ? "bg-red-500/10 border-red-500" : "bg-orange-500/10 border-orange-400"
                      )}
                    >
                      <div className="text-[10px] font-bold uppercase mb-1 flex justify-between">
                         <span className={alert.type === 'critical' ? 'text-red-500' : 'text-orange-400'}>{alert.type}</span>
                         <span className="text-white/20">{alert.timestamp}</span>
                      </div>
                      <div className="text-xs font-medium text-white/90">{alert.message}</div>
                    </motion.div>
                  ))
                ) : (
                  <div className="h-full flex flex-col items-center justify-center opacity-20 py-8">
                     <CheckCircle2 className="h-8 w-8 mb-3" />
                     <span className="text-[10px] font-bold tracking-widest">STREAMS BALANCED</span>
                  </div>
                )}
              </AnimatePresence>
           </div>
           <button className="mt-4 w-full py-2 bg-white/5 border border-white/10 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-white/10 transition-colors">History_DB</button>
        </div>

        {/* Bottom Panel: Row 5-6, Col 1-8 */}
        <div className="col-span-12 lg:col-span-8 lg:row-span-2 grid grid-cols-12 gap-4">
           {/* AI Failure Prediction Card */}
           <div className="col-span-12 lg:col-span-6 bg-zinc-900/50 border border-blue-500/10 rounded-3xl p-6 relative overflow-hidden backdrop-blur-sm group hover:border-blue-500/30 transition-all">
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                 <RefreshCw className="h-24 w-24 text-blue-500 animate-spin-slow" />
              </div>
              <h3 className="text-[10px] font-bold text-blue-500 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                 <Activity className="h-3 w-3" /> AI_Failure_Prophet_v2.1
              </h3>
              <div className="flex items-center justify-between gap-6 relative z-10">
                 <div className="space-y-4">
                    <div>
                       <div className="text-[10px] text-white/40 uppercase tracking-widest mb-1">Failure Probability</div>
                       <div className={cn(
                         "text-4xl font-black font-mono tracking-tighter",
                         failurePrediction.status === 'HIGH RISK' ? "text-red-500" :
                         failurePrediction.status === 'ELEVATED' ? "text-orange-500" : "text-emerald-500"
                       )}>
                          {failurePrediction.probability.toFixed(1)}%
                       </div>
                    </div>
                    <div>
                       <div className="text-[10px] text-white/20 uppercase tracking-[0.2em] font-mono">Status: {failurePrediction.status}</div>
                    </div>
                 </div>
                 <div className="flex-grow max-w-[120px]">
                    <div className="text-[10px] text-white/40 uppercase tracking-widest mb-2">T-Minus_MAINT</div>
                    <div className="text-2xl font-black text-white font-mono tracking-tighter">{failurePrediction.timeToFail}h</div>
                    <div className="text-[10px] text-white/20 mt-1 uppercase">Confidence: {failurePrediction.confidence.toFixed(0)}%</div>
                 </div>
              </div>
              <div className="mt-4 w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                 <motion.div 
                   className={cn(
                     "h-full transition-all duration-1000",
                     failurePrediction.status === 'HIGH RISK' ? "bg-red-500" :
                     failurePrediction.status === 'ELEVATED' ? "bg-orange-500" : "bg-emerald-500"
                   )}
                   initial={{ width: 0 }}
                   animate={{ width: `${failurePrediction.probability}%` }}
                 />
              </div>
           </div>

           {/* Stats Sub-Grid */}
           <div className="col-span-12 lg:col-span-6 grid grid-cols-2 gap-4">
              {[
                { label: 'System Health', val: 'Optimum', col: 'text-emerald-400' },
                { label: 'Cloud Sync', val: '100%', col: 'text-blue-400' },
                { label: 'Latency', val: '4.2ms', col: 'text-blue-200' },
                { label: 'Buffer', val: '0.02%', col: 'text-white/40' }
              ].map(i => (
                <div key={i.label} className="bg-zinc-900/50 border border-white/5 rounded-3xl p-5 flex flex-col justify-center gap-1 hover:bg-zinc-900 transition-all cursor-default group">
                   <span className="text-[10px] font-bold text-white/20 group-hover:text-white/40 transition-colors uppercase tracking-widest">{i.label}</span>
                   <span className={cn("text-lg font-bold font-mono tracking-tighter", i.col)}>{i.val}</span>
                </div>
              ))}
           </div>
        </div>

      </div>
    </div>
  );
}
