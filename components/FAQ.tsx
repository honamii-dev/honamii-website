import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQ_DATA = [
  {
    question: "How do commissions on Discord work?",
    answer: "Simply join my server or DM me. We'll discuss your character reference, scope, and timeline. I'll send an invoice via PayPal/Stripe once approved."
  },
  {
    question: "Do you draw NSFW or Mecha?",
    answer: "I specialize in anime-style characters, fantasy, and mild sci-fi. I do not draw heavy mecha or R-18 content at this time."
  },
  {
    question: "What is included in Commercial Rights?",
    answer: "Commercial rights (usually +50-100% fee) allow you to use the art for merchandise, game assets, or monetized streaming channels."
  },
  {
      question: "What is your typical turnaround time?",
      answer: "For a full-body illustration, it usually takes 2-3 weeks. Live2D models may take 4-6 weeks depending on complexity."
    }
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 border-t border-neutral-200">
      <div className="px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
             <h2 className="text-4xl lg:text-5xl font-semibold text-neutral-900 mb-6">FAQ</h2>
             <p className="text-neutral-500">Everything you need to know before commissioning.</p>
          </div>
          
          <div className="lg:col-span-7 space-y-4">
            {FAQ_DATA.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div 
                  key={index} 
                  className="bg-white rounded-2xl border border-neutral-200 overflow-hidden"
                >
                  <button 
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="w-full flex justify-between items-center p-6 text-left focus:outline-none focus:bg-neutral-50"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                  >
                    <span className="font-medium text-lg">{faq.question}</span>
                    {isOpen ? <ChevronUp className="text-neutral-400" /> : <ChevronDown className="text-neutral-400" />}
                  </button>
                  {isOpen && (
                    <div 
                      id={`faq-answer-${index}`}
                      className="px-6 pb-6 text-neutral-500 leading-relaxed"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;