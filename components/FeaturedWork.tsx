import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Reveal from './Reveal';

const FeaturedWork: React.FC = () => {
  return (
    <section id="work" className="py-24 border-t border-neutral-200 scroll-mt-12">
      <div className="px-6 lg:px-12">
        <div className="flex justify-between items-end mb-16">
          <Reveal>
              <h2 className="text-4xl lg:text-5xl font-semibold text-neutral-900">Selected Works</h2>
          </Reveal>
          <div className="hidden lg:flex gap-4">
             <button 
               className="w-12 h-12 rounded-full border border-neutral-300 flex items-center justify-center hover:bg-neutral-100 transition-colors focus:outline-none focus:ring-2 focus:ring-neutral-900"
               aria-label="Previous project"
             >
                <ArrowRight className="rotate-180" size={20} />
             </button>
             <button 
               className="w-12 h-12 rounded-full border border-neutral-300 flex items-center justify-center hover:bg-neutral-100 transition-colors focus:outline-none focus:ring-2 focus:ring-neutral-900"
               aria-label="Next project"
             >
                <ArrowRight size={20} />
             </button>
          </div>
        </div>

        <div className="space-y-24">
          
          {/* Project 1: Light Theme - Using portfolio-3 (Tea Girl) */}
          <Reveal>
            <div className="bg-neutral-100 rounded-3xl p-12 lg:p-24 relative overflow-hidden group hover:shadow-2xl hover:shadow-neutral-200/50 transition-all duration-700 ease-luxury">
                <div className="absolute top-8 left-8 bg-white px-4 py-2 rounded-full shadow-sm z-10">
                <span className="text-sm font-medium text-neutral-900">Illustration & Design</span>
                </div>
                
                <div className="flex justify-center items-center">
                <div className="relative w-full max-w-4xl aspect-video shadow-2xl rounded-xl bg-white overflow-hidden transform group-hover:scale-[1.03] group-hover:-rotate-1 transition-all duration-700 ease-luxury">
                    <img 
                        src="/portfolio-images/portfolio-3.jpg" 
                        alt="Character Illustration - Tea Time" 
                        loading="lazy"
                        className="w-full h-full object-cover" 
                    />
                    {/* Mock Overlay UI */}
                    <div className="absolute bottom-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                        <span className="bg-black/70 text-white text-xs px-2 py-1 rounded backdrop-blur-md">Concept: Royal</span>
                        <span className="bg-black/70 text-white text-xs px-2 py-1 rounded backdrop-blur-md">Status: Final</span>
                    </div>
                </div>
                </div>
            </div>
          </Reveal>

          {/* Project 2: Dark Theme - Using portfolio-2 (City Girl) */}
          <Reveal>
            <div className="bg-[#1a1a1a] rounded-3xl relative overflow-hidden min-h-[600px] flex flex-col lg:flex-row items-stretch group">
                
                <div className="lg:w-1/2 p-8 lg:p-16 z-10 relative flex flex-col justify-center transform transition-transform duration-700 group-hover:translate-x-4">
                <span className="text-turquoise-400 font-medium mb-4 block">Concept Art - "Night City"</span>
                <h3 className="text-3xl lg:text-5xl font-semibold text-white mb-6 leading-tight">
                    Character design and atmosphere for a modern noir setting.
                </h3>
                <p className="text-neutral-400 text-lg mb-8 max-w-md">
                   Exploring lighting, urban textures, and character attitude in a cyberpunk environment.
                </p>
                <div>
                    <button className="bg-white text-black px-6 py-3 rounded-full font-medium flex items-center gap-2 hover:bg-neutral-200 transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#1a1a1a]">
                        View Gallery <ArrowRight size={18} />
                    </button>
                </div>
                </div>

                <div className="lg:w-1/2 relative min-h-[400px] lg:min-h-full overflow-hidden">
                    <img 
                        src="/portfolio-images/portfolio-2.jpg" 
                        alt="City Noir Character"
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ease-luxury group-hover:scale-110 group-hover:rotate-1"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-[#1a1a1a]/20 to-transparent lg:bg-gradient-to-r lg:from-[#1a1a1a] lg:via-[#1a1a1a]/50 lg:to-transparent"></div>
                </div>
            </div>
          </Reveal>

        </div>

        {/* Bento Grid Section - Mixing the 3 images to create a full gallery feel */}
        <div className="mt-24">
            <Reveal>
                <h3 className="text-3xl font-semibold mb-8 text-neutral-900">Gallery & Sketches</h3>
            </Reveal>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[300px]">
                
                {/* 1. Large Portrait (2x2) - Using portfolio-1 (Clock) as it has good height */}
                <Reveal width="100%" className="md:col-span-2 md:row-span-2 h-full">
                    <div className="group relative rounded-3xl overflow-hidden bg-neutral-900 cursor-pointer h-full">
                        <img 
                            src="/portfolio-images/portfolio-1.jpg" 
                            alt="Time Keeper Illustration" 
                            className="w-full h-full object-cover transition-all duration-700 ease-luxury group-hover:scale-105" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                            <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                <span className="text-turquoise-400 text-sm font-bold tracking-wider uppercase mb-1 block">Illustration</span>
                                <span className="text-white font-medium text-xl">Time Keeper</span>
                            </div>
                        </div>
                    </div>
                </Reveal>

                {/* 2. Top Right (1x1) - Using portfolio-2 (City) cropped */}
                <Reveal width="100%" delay={100} className="h-full">
                    <div className="group relative rounded-3xl overflow-hidden bg-neutral-900 cursor-pointer h-full">
                        <img 
                            src="/portfolio-images/portfolio-2.jpg" 
                            alt="City Details" 
                            className="w-full h-full object-cover transition-all duration-700 ease-luxury group-hover:scale-110" 
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-500"></div>
                        <div className="absolute bottom-6 left-6 text-white font-medium opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0 duration-300">City Vibes</div>
                    </div>
                </Reveal>

                {/* 3. Bottom Right (1x1) - Using portfolio-3 (Tea) cropped */}
                <Reveal width="100%" delay={200} className="h-full">
                    <div className="group relative rounded-3xl overflow-hidden bg-neutral-900 cursor-pointer h-full">
                        <img 
                            src="/portfolio-images/portfolio-3.jpg" 
                            alt="Character Study" 
                            className="w-full h-full object-cover transition-all duration-700 ease-luxury group-hover:scale-110" 
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-500"></div>
                        <div className="absolute bottom-6 left-6 text-white font-medium opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0 duration-300">Character Study</div>
                    </div>
                </Reveal>

                {/* 4. Bottom Row Left (1x1) - Reusing portfolio-2 for balance */}
                <Reveal width="100%" delay={300} className="h-full">
                    <div className="group relative rounded-3xl overflow-hidden bg-neutral-900 cursor-pointer h-full">
                        <img 
                            src="/portfolio-images/portfolio-2.jpg" 
                            alt="Lighting Experiment" 
                            className="w-full h-full object-cover transition-all duration-700 ease-luxury group-hover:scale-110" 
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-500"></div>
                        <div className="absolute bottom-6 left-6 text-white font-medium opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0 duration-300">Lighting</div>
                    </div>
                </Reveal>

                {/* 5. Bottom Row Right (2x1) - Using portfolio-3 (Tea) wide */}
                <Reveal width="100%" delay={400} className="md:col-span-2 h-full">
                    <div className="group relative rounded-3xl overflow-hidden bg-neutral-900 cursor-pointer h-full">
                        <img 
                            src="/portfolio-images/portfolio-3.jpg" 
                            alt="Blue Theme Environment" 
                            className="w-full h-full object-cover transition-all duration-700 ease-luxury group-hover:scale-105" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                            <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                <span className="text-turquoise-400 text-sm font-bold tracking-wider uppercase mb-1 block">Full Render</span>
                                <span className="text-white font-medium text-xl">Aquatic Theme</span>
                            </div>
                        </div>
                    </div>
                </Reveal>
            </div>
        </div>

      </div>
    </section>
  );
};

export default FeaturedWork;