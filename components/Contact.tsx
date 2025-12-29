import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 border-t border-neutral-200 bg-white scroll-mt-12">
      <div className="px-6 lg:px-12 text-center">
        <h2 className="text-5xl lg:text-8xl font-bold tracking-tight text-neutral-900 mb-12">
          Ready to bring your character to life?
        </h2>
        <div className="flex flex-col md:flex-row justify-center items-center gap-6">
           <a href="https://discord.com" className="text-2xl hover:text-turquoise-500 transition-colors font-semibold outline-none focus:ring-2 focus:ring-neutral-900 rounded px-2">
             Discord: Honamii#0000
           </a>
           <span className="hidden md:inline text-neutral-300">|</span>
           <div className="flex gap-6">
              <a 
                href="#" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-lg text-neutral-500 hover:text-neutral-900 outline-none focus:text-neutral-900 focus:underline"
              >
                Twitter/X <ArrowUpRight size={16}/>
              </a>
              <a 
                href="#" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-lg text-neutral-500 hover:text-neutral-900 outline-none focus:text-neutral-900 focus:underline"
              >
                Pixiv <ArrowUpRight size={16}/>
              </a>
              <a 
                href="#" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-lg text-neutral-500 hover:text-neutral-900 outline-none focus:text-neutral-900 focus:underline"
              >
                ArtStation <ArrowUpRight size={16}/>
              </a>
           </div>
        </div>
        <div className="mt-24 text-neutral-400 text-sm">
           © {new Date().getFullYear()} Honamii Art. All rights reserved.
        </div>
      </div>
    </section>
  );
};

export default Contact;