import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, MessageCircle } from 'lucide-react';
import Reveal from './Reveal';

const FAQ_DATA = [
  {
    question: "How do I commission you?",
    answer: "Send me a DM on Discord! We'll chat about your character and timeline, then I'll send an invoice. You'll get updates as I work on it."
  },
  {
    question: "What kind of art do you do?",
    answer: "Anime style characters, fantasy, and light sci fi. I don't do heavy mecha or NSFW at the moment. If you're unsure about your idea, feel free to ask!"
  },
  {
    question: "What are commercial rights?",
    answer: "If you'd like to use the art for merch, games, or monetized streams, that's commercial use. It's an extra 50 to 100% on top of the base price."
  },
  {
    question: "How long does it take?",
    answer: "Full body illustrations usually take 2 to 3 weeks. Live2D models need about 4 to 6 weeks depending on complexity. Rush orders are available too."
  },
  {
    question: "Can I ask for changes?",
    answer: "Of course! Every commission includes 1 revision round. I'll always show you the sketch first before moving to the final."
  },
  {
    question: "How do I pay?",
    answer: "I accept PayPal and Stripe. For orders over $200, it's half upfront and half on completion. Smaller orders are paid upfront."
  }
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 lg:py-24 border-t border-neutral-200/50 dark:border-neutral-800/50">
      <div className="px-6 lg:px-8 xl:px-12 3xl:px-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 lg:gap-12">
          {/* Header */}
          <div className="md:col-span-5">
            <Reveal>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-neutral-900 dark:text-neutral-50 mb-6">
                <span className="text-accent-500">FAQ</span>
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="text-neutral-500 dark:text-neutral-400 mb-8">
                Some questions I get asked a lot.
              </p>
            </Reveal>

            <Reveal delay={200}>
              <motion.a
                href="https://discord.gg/mvzVwUjE"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-accent-500 hover:text-accent-600 font-medium transition-colors"
                whileHover={{ x: 5 }}
              >
                <MessageCircle size={20} />
                Still curious? Feel free to ask me on Discord
              </motion.a>
            </Reveal>
          </div>

          {/* FAQ Items */}
          <div className="md:col-span-7 space-y-4">
            {FAQ_DATA.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <Reveal key={index} delay={index * 50} width="100%">
                  <motion.div
                    className="bg-white/70 dark:bg-neutral-800/70 backdrop-blur-lg rounded-2xl border border-neutral-200/60 dark:border-neutral-700/60 overflow-hidden"
                    initial={false}
                    animate={{
                      boxShadow: isOpen
                        ? '0 10px 40px rgba(0, 0, 0, 0.1)'
                        : '0 1px 3px rgba(0, 0, 0, 0.05)'
                    }}
                  >
                    <motion.button
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="w-full flex justify-between items-center p-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-inset"
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${index}`}
                    >
                      <span className="font-medium text-lg text-neutral-900 dark:text-neutral-100 pr-4">
                        {faq.question}
                      </span>
                      <motion.div
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="flex-shrink-0"
                      >
                        <ChevronDown
                          className={`transition-colors ${
                            isOpen ? 'text-accent-500' : 'text-neutral-400'
                          }`}
                          size={24}
                        />
                      </motion.div>
                    </motion.button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`faq-answer-${index}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: 'easeInOut' }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-6 text-neutral-600 dark:text-neutral-400 leading-relaxed">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
