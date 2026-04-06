import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Reveal from './Reveal';
import { useLightbox } from '../context/LightboxContext';
import { PORTFOLIO_ITEMS, getItemsByCategory } from '../data/portfolio';

const CATEGORY_INFO: Record<string, string> = {
  'Fan Art': 'Illustrations of characters from games and anime I love.',
  'Original': 'Original character designs and concepts.',
  'Commission': 'Custom pieces created for clients.',
  'Chibi': 'Cute, stylized mini versions of characters.',
};

const DISPLAY_CATEGORIES = ['Fan Art', 'Original', 'Commission', 'Chibi'];

const CategoryRow: React.FC<{
  category: string;
  items: typeof PORTFOLIO_ITEMS;
  onImageClick: (item: typeof PORTFOLIO_ITEMS[0], items: typeof PORTFOLIO_ITEMS) => void;
}> = ({ category, items, onImageClick }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollState = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    updateScrollState();
    el.addEventListener('scroll', updateScrollState, { passive: true });
    return () => el.removeEventListener('scroll', updateScrollState);
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 272 * 3;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  if (items.length === 0) return null;

  return (
    <div className="mb-14">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-xl font-semibold text-neutral-900 dark:text-neutral-50">
            {category}
          </h3>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
            {CATEGORY_INFO[category]}
          </p>
        </div>
        <div className="flex gap-2">
          <motion.button
            onClick={() => scroll('left')}
            className={`w-10 h-10 rounded-full border border-neutral-200 dark:border-neutral-700 bg-white/80 dark:bg-neutral-800/80 backdrop-blur-sm flex items-center justify-center transition-all ${!canScrollLeft ? 'opacity-30 cursor-default' : ''}`}
            whileHover={canScrollLeft ? { scale: 1.1 } : {}}
            whileTap={canScrollLeft ? { scale: 0.95 } : {}}
          >
            <ChevronLeft size={18} className="text-neutral-600 dark:text-neutral-400" />
          </motion.button>
          <motion.button
            onClick={() => scroll('right')}
            className={`w-10 h-10 rounded-full border border-neutral-200 dark:border-neutral-700 bg-white/80 dark:bg-neutral-800/80 backdrop-blur-sm flex items-center justify-center transition-all ${!canScrollRight ? 'opacity-30 cursor-default' : ''}`}
            whileHover={canScrollRight ? { scale: 1.1 } : {}}
            whileTap={canScrollRight ? { scale: 0.95 } : {}}
          >
            <ChevronRight size={18} className="text-neutral-600 dark:text-neutral-400" />
          </motion.button>
        </div>
      </div>

      {/* Scrollable Cards */}
      <div className="relative">
        <div
          ref={scrollRef}
          className="flex gap-5 overflow-x-auto hide-scrollbar scroll-smooth py-4"
        >
          {items.map((item) => (
            <motion.div
              key={item.id}
              className="flex-shrink-0 w-56 sm:w-64 cursor-pointer group relative"
              onClick={() => onImageClick(item, items)}
              initial={false}
            >
              <motion.div
                className="aspect-[3/4] rounded-2xl overflow-hidden bg-neutral-200 dark:bg-neutral-800 relative shadow-sm hover:shadow-xl transition-shadow duration-300"
                whileHover={{ y: -6 }}
                initial={{}}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                {item.src.endsWith('.mp4') ? (
                  <motion.video
                    src={item.src}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.08 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 25 }}
                  />
                ) : (
                  <motion.img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.08 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 25 }}
                  />
                )}
                {/* Title overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 invisible group-hover:visible">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-medium text-white truncate">{item.title}</h4>
                    <ChevronRight size={16} className="text-white flex-shrink-0" />
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Scroll fade edge - right */}
        {canScrollRight && (
          <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-neutral-50/90 dark:from-neutral-900/90 to-transparent pointer-events-none" />
        )}
      </div>
    </div>
  );
};

const FeaturedWork: React.FC = () => {
  const { openLightbox } = useLightbox();

  return (
    <section id="work" className="py-16 lg:py-20 border-t border-neutral-200/50 dark:border-neutral-800/50 scroll-mt-12">
      <div className="px-6 lg:px-8 xl:px-12 3xl:px-16">
        <Reveal>
          <h2 className="text-3xl lg:text-4xl font-semibold text-neutral-900 dark:text-neutral-50 mb-2">
            My <span className="text-accent-500">Gallery</span>
          </h2>
          <p className="text-lg text-neutral-500 dark:text-neutral-400 mb-10">
            Click any image to view it in full size.
          </p>
        </Reveal>

        {DISPLAY_CATEGORIES.map((category) => (
          <CategoryRow
            key={category}
            category={category}
            items={getItemsByCategory(category)}
            onImageClick={openLightbox}
          />
        ))}
      </div>
    </section>
  );
};

export default FeaturedWork;
