import React, { useState, useRef } from 'react';
import Reveal from './Reveal';

const VideoShowcase: React.FC = () => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleMouseDown = () => {
    isDragging.current = true;
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging.current) {
      handleMove(e.clientX);
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  const handleClick = (e: React.MouseEvent) => {
    handleMove(e.clientX);
  };

  return (
    <section className="py-20 lg:py-24 border-t border-neutral-200/50 dark:border-neutral-800/50 scroll-mt-12">
      <div className="px-6 lg:px-8 xl:px-12 3xl:px-16">
        {/* Two Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">

          {/* Left - Comparison Slider */}
          <Reveal>
            <div
              ref={containerRef}
              className="relative rounded-3xl overflow-hidden cursor-ew-resize select-none shadow-lg"
              onMouseDown={handleMouseDown}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              onMouseMove={handleMouseMove}
              onTouchMove={handleTouchMove}
              onClick={handleClick}
            >
              {/* Video (Background - Dynamic) */}
              <div className="relative w-full">
                <video
                  src="/compressedImages/LunaValentineAnimation.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  className="w-full h-auto"
                />

                {/* Label - Dynamic */}
                <span className="absolute bottom-4 right-4 px-3 py-1.5 bg-white/80 dark:bg-black/60 backdrop-blur-sm text-neutral-700 dark:text-neutral-200 text-xs font-medium rounded-full">
                  Animated
                </span>
              </div>

              {/* Static Image (Foreground - clips based on slider) */}
              <div
                className="absolute inset-0 overflow-hidden pointer-events-none"
                style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
              >
                <img
                  src="/compressedImages/PGR Valentines Luna 2023.png"
                  alt="Static illustration"
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover"
                  draggable={false}
                />

                {/* Label - Static */}
                <span className="absolute bottom-4 left-4 px-3 py-1.5 bg-white/80 dark:bg-black/60 backdrop-blur-sm text-neutral-700 dark:text-neutral-200 text-xs font-medium rounded-full">
                  Static
                </span>
              </div>

              {/* Slider Handle */}
              <div
                className="absolute top-0 bottom-0 w-1 bg-white shadow-lg cursor-ew-resize"
                style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
              >
                {/* Handle Circle */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-neutral-600">
                    <path d="M18 8L22 12L18 16" />
                    <path d="M6 8L2 12L6 16" />
                  </svg>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right - Content */}
          <Reveal delay={100}>
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-neutral-900 dark:text-neutral-50 leading-[1.1]">
                From concept to <span className="text-accent-500">creation</span>
              </h2>

              <p className="text-lg text-neutral-500 dark:text-neutral-400 leading-relaxed">
                Got a character in mind? Let's work together to bring them to life.
              </p>
            </div>
          </Reveal>

        </div>
      </div>
    </section>
  );
};

export default VideoShowcase;
