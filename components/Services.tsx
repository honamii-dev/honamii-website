import React from 'react';
import { motion } from 'framer-motion';

const Services: React.FC = () => {
  return (
    <section id="about" className="py-20 lg:py-24 border-t border-neutral-200/50 dark:border-neutral-800/50 scroll-mt-12">
      <div className="px-6 lg:px-8 xl:px-12 3xl:px-16">
        {/* Two Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 lg:gap-12 items-center">

          {/* Left - Video */}
          <motion.div
            className="relative rounded-3xl overflow-hidden min-h-[350px] md:min-h-[400px] lg:min-h-[500px]"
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
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-neutral-900 dark:text-neutral-50 leading-[1.1]">
              About <span className="text-accent-500">me</span>
            </h2>

            <p className="text-base lg:text-lg text-neutral-500 dark:text-neutral-400 leading-relaxed">
              I love bringing your ideas to life. Every character has a story, and I'm here to help tell it.
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Services;
