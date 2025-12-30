import React from 'react';
import { motion } from 'framer-motion';

const Services: React.FC = () => {
  return (
    <section id="about" className="py-20 lg:py-24 border-t border-neutral-200 dark:border-neutral-800 scroll-mt-12">
      <div className="px-6 lg:px-8 xl:px-12">
        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">

          {/* Left - Video */}
          <motion.div
            className="relative rounded-3xl overflow-hidden min-h-[400px] lg:min-h-[500px]"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <video
              src="/compressedImages/AlphaAnimation.mp4"
              autoPlay
              loop
              muted
              playsInline
              preload="none"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </motion.div>

          {/* Right - Text Content */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h2 className="text-4xl lg:text-5xl font-semibold text-neutral-900 dark:text-neutral-50 leading-[1.1]">
              A bit <span className="text-accent-500">about me</span>
            </h2>

            <p className="text-xl lg:text-2xl font-medium text-neutral-700 dark:text-neutral-300 leading-relaxed">
              No handoffs between artists. Just you and me from sketch to final piece.
            </p>

            <p className="text-neutral-500 dark:text-neutral-400 text-base leading-relaxed">
              VTuber models, game art, illustrations. I genuinely love what I do, and I think it shows.
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Services;
