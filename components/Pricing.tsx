import React from 'react';
import { ArrowRight, CheckCircle2, Info, Paintbrush, ShieldCheck, Clock } from 'lucide-react';

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-24 border-t border-neutral-200 scroll-mt-12">
      <div className="px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Text */}
          <div className="lg:col-span-5 space-y-8 sticky top-24">
            <h2 className="text-4xl lg:text-5xl font-semibold text-neutral-900 leading-[1.1]">
              Commission Rates & Slots.
            </h2>
            <p className="text-lg text-neutral-500 max-w-md leading-relaxed">
              Transparent pricing for personal and commercial use. Secure your slot via Discord.
            </p>
          </div>

          {/* Pricing Card */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-8 border border-neutral-200 shadow-sm">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <h3 className="text-xl font-bold">Full Body Illustration</h3>
                <span className="bg-neutral-100 px-3 py-1 rounded-full text-xs font-semibold text-neutral-600">Open for April</span>
              </div>
              
              <div className="mb-6">
                <p className="text-neutral-500 mb-4">High-fidelity render with detailed background.</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-neutral-900">Start $350</span>
                  <span className="text-neutral-500 font-medium">/character</span>
                </div>
              </div>

              <div className="flex flex-col md:flex-row gap-4 mb-8">
                 <a href="https://discord.com" target="_blank" rel="noreferrer" className="flex-1 bg-turquoise-500 text-white py-4 rounded-full font-medium hover:bg-turquoise-600 transition-colors flex justify-center items-center gap-2 shadow-lg shadow-turquoise-500/20">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                        <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286z"/>
                    </svg>
                    DM to Commission
                </a>
                <button className="flex-1 bg-white text-neutral-900 border border-neutral-200 py-4 rounded-full font-medium hover:bg-neutral-50 transition-colors flex justify-center items-center gap-2">
                  <Info size={18} /> TOS
                </button>
              </div>

              <div className="space-y-4 pt-8 border-t border-neutral-100">
                <div className="flex items-center gap-3 text-neutral-600">
                  <Paintbrush size={18} className="text-neutral-400" />
                  <span className="text-sm">Includes 3 revision rounds</span>
                </div>
                <div className="flex items-center gap-3 text-neutral-600">
                  <ShieldCheck size={18} className="text-neutral-400" />
                  <span className="text-sm">Commercial rights available (+50%)</span>
                </div>
                <div className="flex items-center gap-3 text-neutral-600">
                  <Clock size={18} className="text-neutral-400" />
                  <span className="text-sm">Typical turnaround: 14-21 days</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Pricing;