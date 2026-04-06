import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';
import Reveal from './Reveal';

const TESTIMONIALS_DATA = [
  {
    quote: "The character design perfectly captured the lore I wrote. My debut stream was a huge success thanks to this model!",
    author: "KitsuneMiko",
    role: "VTuber / Streamer",
    avatar: "K",
    color: "from-pink-500 to-purple-500"
  },
  {
    quote: "Professional, fast, and insane attention to detail. The splash art for our game's Steam page doubled our clicks.",
    author: "Alex Rivera",
    role: "Indie Game Developer",
    avatar: "A",
    color: "from-accent-400 to-accent-600"
  },
  {
    quote: "Honamii absolutely nailed the emote pack. The community loves them and spams them constantly.",
    author: "ProGamerJay",
    role: "Twitch Partner",
    avatar: "P",
    color: "from-orange-500 to-red-500"
  },
  {
    quote: "Working with Honamii was seamless. They understood my vision immediately and the final result exceeded expectations.",
    author: "Luna Stellar",
    role: "VTuber Agency Owner",
    avatar: "L",
    color: "from-blue-500 to-purple-500"
  }
];

const Testimonials: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const container = scrollRef.current;
      const firstCard = container.firstElementChild;
      const scrollAmount = firstCard ? firstCard.clientWidth + 32 : 400;
      const maxScroll = container.scrollWidth - container.clientWidth;

      if (direction === 'right') {
        // If at or near the end, loop back to start
        if (container.scrollLeft >= maxScroll - 10) {
          container.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
      } else {
        // If at or near the start, loop to end
        if (container.scrollLeft <= 10) {
          container.scrollTo({ left: maxScroll, behavior: 'smooth' });
        } else {
          container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        }
      }
    }
  };

  return (
    <section className="py-20 lg:py-24 border-t border-neutral-200/50 dark:border-neutral-800/50 overflow-hidden">
      <div className="px-6 lg:px-8 xl:px-12 3xl:px-16">
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-12 gap-6">
          <div>
            <Reveal>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-neutral-900 dark:text-neutral-50 mb-4">
                Kind <span className="text-accent-500">words</span>
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="text-neutral-500 dark:text-neutral-400">
                From people I've had the pleasure of working with.
              </p>
            </Reveal>
          </div>

          {/* Navigation */}
          <Reveal delay={200}>
            <div className="flex gap-3">
              <motion.button
                onClick={() => scroll('left')}
                className="w-12 h-12 rounded-full border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 flex items-center justify-center hover:bg-neutral-50 dark:hover:bg-neutral-700 transition-colors"
                aria-label="Scroll left"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <ArrowLeft size={20} className="text-neutral-900 dark:text-neutral-100" />
              </motion.button>
              <motion.button
                onClick={() => scroll('right')}
                className="w-12 h-12 rounded-full bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 flex items-center justify-center hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors"
                aria-label="Scroll right"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <ArrowRight size={20} />
              </motion.button>
            </div>
          </Reveal>
        </div>

        {/* Carousel */}
        <div className="relative">
          <div
            ref={scrollRef}
            className="flex gap-8 overflow-x-auto hide-scrollbar pb-8 snap-x"
            role="region"
            aria-label="Testimonials carousel"
          >
            {TESTIMONIALS_DATA.map((t, i) => (
              <Reveal key={i} delay={i * 100}>
                <motion.div
                  className="min-w-[300px] md:min-w-[450px] bg-white/70 dark:bg-neutral-800/70 backdrop-blur-lg p-8 md:p-10 rounded-3xl border border-neutral-200/50 dark:border-neutral-700/50 shadow-sm snap-start relative overflow-hidden group"
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Quote Icon */}
                  <Quote
                    size={48}
                    className="absolute top-6 right-6 text-neutral-100 dark:text-neutral-700 opacity-50"
                  />

                  {/* Quote Text */}
                  <p className="text-lg md:text-xl font-medium leading-relaxed mb-8 text-neutral-800 dark:text-neutral-200 relative z-10">
                    "{t.quote}"
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-4">
                    <motion.div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${t.color} flex items-center justify-center text-white font-bold shadow-lg`}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                    >
                      {t.avatar}
                    </motion.div>
                    <div>
                      <p className="font-bold text-neutral-900 dark:text-neutral-100">
                        {t.author}
                      </p>
                      <p className="text-sm text-neutral-500 dark:text-neutral-400">
                        {t.role}
                      </p>
                    </div>
                  </div>

                  {/* Decorative gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${t.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                </motion.div>
              </Reveal>
            ))}

            {/* Spacer for scroll end */}
            <div className="min-w-[1px]" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
