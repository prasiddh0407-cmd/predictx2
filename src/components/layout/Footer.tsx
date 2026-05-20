import { Activity, Github, Twitter, Linkedin, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-[#0A0A0C] border-t border-white/5 py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center space-x-2 mb-6 uppercase">
              <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
                <Activity className="h-5 w-5 text-white" />
              </div>
              <span className="text-2xl font-bold tracking-tight text-white">PredictX</span>
            </Link>
            <p className="text-white/40 max-w-md leading-relaxed">
              Empowering industrial intelligence through AI-driven predictive maintenance. 
              Reduce downtime, optimize performance, and extend asset life with our real-time monitoring solutions.
            </p>
          </div>
          
          <div>
            <h3 className="text-sm font-bold text-white/20 uppercase tracking-widest mb-6">Solutions</h3>
            <ul className="space-y-4">
              <li><Link to="/features" className="text-white/60 hover:text-white transition-colors">Features</Link></li>
              <li><Link to="/dashboard" className="text-white/60 hover:text-white transition-colors">Dashboard</Link></li>
              <li><Link to="/how-it-works" className="text-white/60 hover:text-white transition-colors">Workflow</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-white/20 uppercase tracking-widest mb-6">Connect</h3>
            <ul className="space-y-4">
              <li><Link to="/contact" className="text-white/60 hover:text-white transition-colors underline underline-offset-4">Technical Inquiry</Link></li>
            </ul>
          </div>
        </div>
        

      </div>
    </footer>
  );
}
