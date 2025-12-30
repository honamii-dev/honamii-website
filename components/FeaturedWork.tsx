import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Reveal from './Reveal';
import { useLightbox } from '../context/LightboxContext';
import { PORTFOLIO_ITEMS, getItemsByCategory } from '../data/portfolio';

const CATEGORY_INFO: Record<string, string> = {
  'Fan Art': 'Illustrations of characters from games and anime I love.',
  'Original': 'My own character designs and concepts.',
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

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      // Card width (w-64 = 256px) + gap (gap-4 = 16px) = 272px per card, scroll 3 at a time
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
            className="w-10 h-10 rounded-full border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 flex items-center justify-center shadow-md shadow-neutral-200/50 dark:shadow-black/20 transition-all"
            whileHover={{ scale: 1.1, y: -2, boxShadow: '0 8px 20px rgba(0,0,0,0.15)' }}
            whileTap={{ scale: 0.95 }}
          >
            <ChevronLeft size={18} className="text-neutral-600 dark:text-neutral-400" />
          </motion.button>
          <motion.button
            onClick={() => scroll('right')}
            className="w-10 h-10 rounded-full border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 flex items-center justify-center shadow-md shadow-neutral-200/50 dark:shadow-black/20 transition-all"
            whileHover={{ scale: 1.1, y: -2, boxShadow: '0 8px 20px rgba(0,0,0,0.15)' }}
            whileTap={{ scale: 0.95 }}
          >
            <ChevronRight size={18} className="text-neutral-600 dark:text-neutral-400" />
          </motion.button>
        </div>
      </div>

      {/* Scrollable Cards */}
      <div
        ref={scrollRef}
        className="flex gap-5 overflow-x-auto hide-scrollbar scroll-smooth py-4"
      >
        {items.map((item) => (
          <motion.div
            key={item.id}
            className="flex-shrink-0 w-64 cursor-pointer group relative"
            onClick={() => onImageClick(item, items)}
            initial={false}
          >
            {/* Card with animated shadow and lift */}
            <motion.div
              className="aspect-[3/4] rounded-2xl overflow-hidden bg-neutral-200 dark:bg-neutral-800 mb-3"
              whileHover={{
                y: -8,
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.35), 0 12px 24px -8px rgba(0, 0, 0, 0.2)'
              }}
              initial={{
                boxShadow: '0 10px 30px -10px rgba(0, 0, 0, 0.2), 0 4px 12px -4px rgba(0, 0, 0, 0.1)'
              }}
              transition={{
                type: 'spring',
                stiffness: 300,
                damping: 20
              }}
            >
              <motion.img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.08 }}
                transition={{
                  type: 'spring',
                  stiffness: 200,
                  damping: 25
                }}
              />
            </motion.div>

            <h4 className="text-sm font-medium text-neutral-900 dark:text-neutral-100 truncate group-hover:text-accent-500 transition-colors duration-300">
              {item.title}
            </h4>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const FeaturedWork: React.FC = () => {
  const { openLightbox } = useLightbox();

  return (
    <section id="work" className="py-16 lg:py-20 border-t border-neutral-200 dark:border-neutral-800 scroll-mt-12">
      <div className="px-6 lg:px-8 xl:px-12">
        <Reveal>
          <h2 className="text-3xl lg:text-4xl font-semibold text-neutral-900 dark:text-neutral-50 mb-2">
            Some of my <span className="text-accent-500">work</span>
          </h2>
          <p className="text-neutral-500 dark:text-neutral-400 mb-10">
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
