import React, { useRef } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const TESTIMONIALS_DATA = [
  {
    quote: "The character design perfectly captured the lore I wrote. My debut stream was a huge success thanks to this model!",
    author: "KitsuneMiko",
    role: "VTuber / Streamer",
    image: "https://picsum.photos/seed/kitsune/100/100"
  },
  {
    quote: "Professional, fast, and insane attention to detail. The splash art for our game's steam page doubled our click-through rate.",
    author: "Alex Rivera",
    role: "Indie Game Developer",
    image: "https://picsum.photos/seed/alex/100/100"
  },
  {
      quote: "Honamii absolutely nailed the emote pack. The community loves them and spams them constantly.",
      author: "ProGamerJay",
      role: "Twitch Partner",
      image: "https://picsum.photos/seed/jay/100/100"
    }
];

const Testimonials: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const firstCard = scrollRef.current.firstElementChild;
      const scrollAmount = firstCard ? firstCard.clientWidth + 32 : 400; 
      
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="py-24 border-t border-neutral-200 overflow-hidden">
      <div className="px-6 lg:px-12">
        <h2 className="text-4xl lg:text-5xl font-semibold text-neutral-900 mb-6">Client Love.</h2>
        <p className="text-neutral-500 mb-12">Trusted by content creators and game studios worldwide.</p>

        <div className="relative">
            <div 
                ref={scrollRef}
                className="flex gap-8 overflow-x-auto hide-scrollbar pb-8 snap-x"
                role="region"
                aria-label="Testimonials carousel"
            >
            {TESTIMONIALS_DATA.map((t, i) => (
                <div key={i} className="min-w-[350px] md:min-w-[500px] bg-white p-8 md:p-12 rounded-3xl border border-neutral-100 shadow-sm snap-start">
                    <p className="text-xl md:text-2xl font-medium leading-relaxed mb-8 text-neutral-800">"{t.quote}"</p>
                    <div className="flex items-center gap-4">
                        <img 
                          src={t.image} 
                          alt={t.author} 
                          loading="lazy"
                          className="w-12 h-12 rounded-lg object-cover" 
                        />
                        <div>
                            <p className="font-bold text-neutral-900">{t.author}</p>
                            <p className="text-sm text-neutral-500">{t.role}</p>
                        </div>
                    </div>
                </div>
            ))}
             <div className="min-w-[1px]" aria-hidden="true"></div>
            </div>

            <div className="flex justify-end gap-4 mt-8">
                <button 
                    onClick={() => scroll('left')}
                    className="w-12 h-12 rounded-full border border-neutral-200 bg-white flex items-center justify-center hover:bg-neutral-50 transition-colors focus:outline-none focus:ring-2 focus:ring-neutral-900"
                    aria-label="Scroll left"
                >
                    <ArrowLeft size={20} />
                </button>
                <button 
                    onClick={() => scroll('right')}
                    className="w-12 h-12 rounded-full bg-neutral-900 text-white flex items-center justify-center hover:bg-neutral-800 transition-colors focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:ring-offset-2"
                    aria-label="Scroll right"
                >
                    <ArrowRight size={20} />
                </button>
            </div>
        </div>

      </div>
    </section>
  );
};

export default Testimonials;