import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Reveal from './Reveal';
import MagneticButton from './MagneticButton';

const Pricing: React.FC = () => {
  const [options, setOptions] = useState({
    type: 'full body',
    background: 'simple',
    characters: 1,
    commercial: false,
    rush: false,
  });

  const basePrices: Record<string, number> = {
    'head & icon': 25,
    'waist & half body': 85,
    'thigh up & 3/4 body': 110,
    'full body': 145,
  };

  const backgroundPrices: Record<string, number> = {
    transparent: 0,
    simple: 15,
    detailed: 40,
  };

  const calculatePrice = () => {
    let price = basePrices[options.type] || 145;
    price += backgroundPrices[options.background] || 0;
    price *= options.characters;
    if (options.commercial) price *= 1.5;
    if (options.rush) price *= 1.3;
    return Math.round(price);
  };

  return (
    <section id="pricing" className="py-12 sm:py-16 lg:py-20 xl:py-24 border-t border-neutral-200/50 dark:border-neutral-800/50 scroll-mt-12">
      <div className="px-6 lg:px-8 xl:px-12 3xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 xl:gap-20">

          {/* Left Side - Text + CTA */}
          <div className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <Reveal>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-neutral-900 dark:text-neutral-50 leading-tight">
                Want to <span className="text-accent-500">work together</span>?
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="text-base sm:text-lg text-neutral-500 dark:text-neutral-400 max-w-md leading-relaxed">
                Use the calculator for a rough estimate, then reach out so we can chat about your project.
              </p>
            </Reveal>

            {/* DM to Commission Button */}
            <Reveal delay={200}>
              <MagneticButton
                as="a"
                href="https://discord.gg/mvzVwUjE"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 bg-accent-500 hover:bg-accent-400 text-white font-medium rounded-full transition-all duration-300 shadow-[0_0_20px_rgba(165,80,187,0.4)] hover:shadow-[0_0_35px_rgba(165,80,187,0.6)]"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.419-2.1568 2.419zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.419-2.1568 2.419z"/>
                </svg>
                DM to Commission
              </MagneticButton>
            </Reveal>
          </div>

          {/* Right Side - Price Calculator */}
          <Reveal delay={150}>
            <div className="bg-white/60 dark:bg-neutral-800/60 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-neutral-200/60 dark:border-neutral-700/60 shadow-xl shadow-neutral-300/30 dark:shadow-black/20">
              <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-neutral-100 mb-6">
                Estimate your commission
              </h3>

              <div className="space-y-6">
                {/* Type Selection */}
                <div>
                  <label className="text-sm font-medium text-neutral-600 dark:text-neutral-400 mb-2 block">
                    Commission Type
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {Object.entries(basePrices).map(([type, price]) => (
                      <button
                        key={type}
                        onClick={() => setOptions({ ...options, type })}
                        className={`p-3 rounded-xl text-sm font-medium transition-all ${
                          options.type === type
                            ? 'bg-accent-500 text-white shadow-md shadow-accent-500/25'
                            : 'bg-white/80 dark:bg-neutral-700/80 text-neutral-700 dark:text-neutral-300 hover:bg-white dark:hover:bg-neutral-600'
                        }`}
                      >
                        {type.charAt(0).toUpperCase() + type.slice(1)} (${price})
                      </button>
                    ))}
                  </div>
                </div>

                {/* Background Selection */}
                <div>
                  <label className="text-sm font-medium text-neutral-600 dark:text-neutral-400 mb-2 block">
                    Background
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {Object.entries(backgroundPrices).map(([bg, price]) => (
                      <button
                        key={bg}
                        onClick={() => setOptions({ ...options, background: bg })}
                        className={`p-3 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                          options.background === bg
                            ? 'bg-accent-500 text-white shadow-md shadow-accent-500/25'
                            : 'bg-white/80 dark:bg-neutral-700/80 text-neutral-700 dark:text-neutral-300 hover:bg-white dark:hover:bg-neutral-600'
                        }`}
                      >
                        {bg.charAt(0).toUpperCase() + bg.slice(1)} {price > 0 && `+$${price}`}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Character Count */}
                <div>
                  <label className="text-sm font-medium text-neutral-600 dark:text-neutral-400 mb-2 block">
                    Number of Characters: {options.characters}
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="4"
                    value={options.characters}
                    onChange={(e) => setOptions({ ...options, characters: parseInt(e.target.value) })}
                    className="w-full accent-accent-500"
                  />
                  <div className="flex justify-between text-xs text-neutral-400 mt-1">
                    <span>1</span>
                    <span>2</span>
                    <span>3</span>
                    <span>4</span>
                  </div>
                </div>

                {/* Toggles */}
                <div className="flex flex-wrap gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={options.commercial}
                      onChange={(e) => setOptions({ ...options, commercial: e.target.checked })}
                      className="w-5 h-5 rounded accent-accent-500"
                    />
                    <span className="text-sm text-neutral-700 dark:text-neutral-300">Commercial (+50%)</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={options.rush}
                      onChange={(e) => setOptions({ ...options, rush: e.target.checked })}
                      className="w-5 h-5 rounded accent-accent-500"
                    />
                    <span className="text-sm text-neutral-700 dark:text-neutral-300">Rush (+30%)</span>
                  </label>
                </div>

                {/* Total */}
                <div className="pt-6 border-t border-neutral-200 dark:border-neutral-700">
                  <div className="flex justify-between items-center">
                    <span className="text-neutral-500 dark:text-neutral-400 text-sm">Estimated Total</span>
                    <motion.span
                      key={calculatePrice()}
                      initial={{ scale: 1.2, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="text-3xl sm:text-4xl font-bold text-accent-500"
                    >
                      ${calculatePrice()}
                    </motion.span>
                  </div>
                  <p className="text-xs text-neutral-400 mt-2">
                    Final price depends on complexity. Let's talk!
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

        </div>
      </div>
    </section>
  );
};

export default Pricing;
