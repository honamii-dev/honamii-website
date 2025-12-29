import React from 'react';
import { Play, Gamepad2 } from 'lucide-react';
import Reveal from './Reveal';

const Hero: React.FC = () => {
  return (
    <section id="home" className="min-h-screen flex items-center border-b border-neutral-200 lg:border-none scroll-mt-12 overflow-hidden">
      <div className="container mx-auto px-6 py-12 lg:px-12 lg:py-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          
          {/* Left Content */}
          <div className="space-y-8">
            <Reveal>
                <h1 className="text-5xl lg:text-7xl font-semibold tracking-tight text-neutral-900 leading-[1.1]">
                Visual storytelling for games, VTubers, and anime-inspired worlds.
                </h1>
            </Reveal>
            
            <Reveal delay={200}>
                <p className="text-lg text-neutral-500 max-w-lg leading-relaxed">
                I specialize in high-impact character design, Live2D rigging, and key visuals. 
                Bringing 2D concepts to life for streamers and indie devs.
                </p>
            </Reveal>

            <Reveal delay={400}>
                <a href="https://discord.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 px-8 py-4 bg-turquoise-500 hover:bg-turquoise-600 text-white font-medium rounded-full transition-all duration-300 transform hover:scale-105 hover:shadow-xl hover:shadow-turquoise-500/20 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:ring-offset-2">
                {/* Discord SVG Icon */}
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.419-2.1568 2.419zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.419-2.1568 2.419z"/>
                </svg>
                Book Commission
                </a>
            </Reveal>

            <Reveal delay={600} width="100%">
              <div className="pt-8">
                <p className="text-sm text-neutral-400 mb-6">Past collaborations & clients</p>
                <div className="overflow-hidden relative w-full mask-linear-fade">
                    <div className="flex w-max gap-12 opacity-40 grayscale animate-marquee hover:pause">
                        {/* Duplicated content for infinite scroll */}
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="flex gap-12 shrink-0">
                                <span className="text-xl font-bold font-sans tracking-tight flex items-center gap-1"><Gamepad2 size={20}/> INDIE.IO</span>
                                <span className="text-xl font-bold uppercase tracking-widest font-mono">TWITCH</span>
                                <span className="text-xl font-bold bg-black text-white px-2">V-STUDIO</span>
                                <span className="text-xl font-bold tracking-tighter">PIXIV_FACTORY</span>
                                <span className="text-xl font-bold font-serif italic">CyberConnect</span>
                            </div>
                        ))}
                    </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Content - Visual Showcase */}
          <Reveal delay={500} className="w-full h-full flex justify-center">
            <div className="relative w-full max-w-md lg:max-w-full">
                <div 
                className="relative w-full aspect-[9/16] lg:aspect-[4/5] bg-neutral-900 rounded-3xl overflow-hidden shadow-2xl flex items-center justify-center group cursor-pointer focus-within:ring-4 focus-within:ring-neutral-200 transform transition-transform duration-700 ease-luxury hover:-translate-y-2"
                role="button"
                tabIndex={0}
                aria-label="View art showreel"
                >
                {/* Main Hero Image - Using portfolio-1 (Clock Girl) as it fits portrait best */}
                <img 
                    src="/portfolio-images/portfolio-1.jpg" 
                    alt="Anime character illustration showcase" 
                    aria-hidden="true"
                    loading="eager"
                    className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:scale-110 group-hover:opacity-100 transition-all duration-1000 ease-luxury"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-neutral-900/90 group-hover:to-neutral-900/70 transition-colors duration-500"></div>
                
                <div className="absolute bottom-0 left-0 w-full p-8 text-white transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                    <p className="text-sm font-mono text-turquoise-400 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">LATEST WORK</p>
                    <p className="text-2xl font-bold mb-4">Project: Time Keeper</p>
                    <div className="flex items-center gap-2 text-sm text-neutral-300 group-hover:text-white transition-colors">
                        <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm group-hover:scale-110 transition-transform duration-300">
                            <Play size={14} fill="currentColor" />
                        </span>
                        <span>View Details</span>
                    </div>
                </div>
                </div>
            </div>
          </Reveal>

        </div>
      </div>
    </section>
  );
};

export default Hero;