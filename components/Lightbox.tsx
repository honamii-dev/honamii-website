import React, { useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Download, ExternalLink } from 'lucide-react';
import { useLightbox } from '../context/LightboxContext';

const Lightbox: React.FC = () => {
  const {
    isOpen,
    currentItem,
    items,
    currentIndex,
    closeLightbox,
    nextItem,
    prevItem,
  } = useLightbox();

  // Handle keyboard navigation
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (!isOpen) return;

    switch (e.key) {
      case 'Escape':
        closeLightbox();
        break;
      case 'ArrowRight':
        nextItem();
        break;
      case 'ArrowLeft':
        prevItem();
        break;
    }
  }, [isOpen, closeLightbox, nextItem, prevItem]);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  if (!currentItem) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex items-center justify-center"
          onClick={closeLightbox}
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/95 backdrop-blur-xl"
          />

          {/* Close Button */}
          <motion.button
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ delay: 0.1 }}
            onClick={closeLightbox}
            className="absolute top-3 right-3 sm:top-4 sm:right-4 lg:top-6 lg:right-6 z-10 p-2 sm:p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Close lightbox"
          >
            <X size={20} className="sm:w-6 sm:h-6" />
          </motion.button>

          {/* Navigation - Previous */}
          {items.length > 1 && (
            <motion.button
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              onClick={(e) => {
                e.stopPropagation();
                prevItem();
              }}
              className="absolute left-2 sm:left-4 lg:left-6 z-10 p-2 sm:p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              aria-label="Previous image"
            >
              <ChevronLeft size={20} className="sm:w-6 sm:h-6" />
            </motion.button>
          )}

          {/* Navigation - Next */}
          {items.length > 1 && (
            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              onClick={(e) => {
                e.stopPropagation();
                nextItem();
              }}
              className="absolute right-2 sm:right-4 lg:right-6 z-10 p-2 sm:p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              aria-label="Next image"
            >
              <ChevronRight size={20} className="sm:w-6 sm:h-6" />
            </motion.button>
          )}

          {/* Main Content */}
          <motion.div
            key={currentItem.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            className="relative max-w-[95vw] sm:max-w-[90vw] lg:max-w-6xl max-h-[85vh] mx-2 sm:mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Image */}
            <motion.img
              src={currentItem.src}
              alt={currentItem.alt}
              className="max-w-full max-h-[60vh] sm:max-h-[65vh] lg:max-h-[70vh] object-contain rounded-lg shadow-2xl"
              layoutId={`image-${currentItem.id}`}
            />

            {/* Info Panel */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 lg:p-6 bg-gradient-to-t from-black/80 via-black/40 to-transparent rounded-b-lg"
            >
              <div className="flex justify-between items-end gap-4">
                <div className="min-w-0 flex-1">
                  <span className="text-accent-400 text-xs sm:text-sm font-medium uppercase tracking-wider">
                    {currentItem.category}
                  </span>
                  <h3 className="text-white text-lg sm:text-xl lg:text-2xl font-bold mt-0.5 sm:mt-1 truncate">
                    {currentItem.title}
                  </h3>
                  {currentItem.description && (
                    <p className="text-neutral-300 text-xs sm:text-sm lg:text-base mt-1 sm:mt-2 max-w-lg line-clamp-2 sm:line-clamp-none">
                      {currentItem.description}
                    </p>
                  )}
                  <div className="flex gap-2 sm:gap-4 mt-2 sm:mt-3 text-xs sm:text-sm text-neutral-400">
                    {currentItem.year && <span>{currentItem.year}</span>}
                    {currentItem.client && <span className="hidden sm:inline">Client: {currentItem.client}</span>}
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex gap-2 sm:gap-3 flex-shrink-0">
                  <a
                    href={currentItem.src}
                    download
                    className="p-2 sm:p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                    aria-label="Download image"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Download size={16} className="sm:w-5 sm:h-5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Thumbnail Strip */}
          {items.length > 1 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ delay: 0.3 }}
              className="absolute bottom-3 sm:bottom-4 lg:bottom-6 left-1/2 -translate-x-1/2 flex gap-1.5 sm:gap-2"
            >
              {items.slice(0, 10).map((item, index) => (
                <button
                  key={item.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    // Use goToItem from context if needed
                  }}
                  className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full transition-all ${
                    index === currentIndex
                      ? 'bg-accent-500 w-4 sm:w-6'
                      : 'bg-white/40 hover:bg-white/60'
                  }`}
                  aria-label={`Go to image ${index + 1}`}
                />
              ))}
              {items.length > 10 && (
                <span className="text-white/60 text-xs ml-1">+{items.length - 10}</span>
              )}
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Lightbox;
