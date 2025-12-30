import React from 'react';
import { ArrowRight } from 'lucide-react';
import Reveal from './Reveal';
import MagneticButton from './MagneticButton';

const Hero: React.FC = () => {

  return (
    <section id="home" className="min-h-screen flex items-center scroll-mt-12 pt-20 md:pt-0">
      <div className="w-full px-6 md:px-8 xl:px-12 3xl:px-16 py-12 md:py-0">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 lg:gap-16 items-center">

          {/* Left Content */}
          <div className="space-y-8">
            <Reveal>
              <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-50 leading-[1.1]">
                Hi, I'm Honamii! I bring <span className="text-accent-500">characters</span> to life.
              </h1>
            </Reveal>

            <Reveal delay={200}>
              <p className="text-lg text-neutral-500 dark:text-neutral-400 max-w-lg leading-relaxed">
                I handle everything from design to animation, so your character turns out exactly how you imagined.
              </p>
            </Reveal>

            <Reveal delay={400}>
              <div className="flex flex-wrap gap-4">
                <MagneticButton
                  as="a"
                  href="https://discord.gg/mvzVwUjE"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-accent-500 hover:bg-accent-400 text-white font-medium rounded-full transition-all duration-300 shadow-[0_0_20px_rgba(165,80,187,0.4)] hover:shadow-[0_0_35px_rgba(165,80,187,0.6)]"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.419-2.1568 2.419zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.419-2.1568 2.419z"/>
                  </svg>
                  Book Commission
                </MagneticButton>

                <MagneticButton
                  as="a"
                  href="#work"
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-transparent border border-neutral-300 dark:border-neutral-700 text-neutral-900 dark:text-neutral-100 font-medium rounded-full transition-all duration-300 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                >
                  View Work
                  <ArrowRight size={18} />
                </MagneticButton>
              </div>
            </Reveal>
          </div>

          {/* Right Content - Visual Showcase */}
          <Reveal delay={500} width="100%" className="w-full h-full flex justify-center md:justify-end">
            <div className="relative w-full max-w-lg xl:max-w-xl 2xl:max-w-2xl 3xl:max-w-3xl">
              <div className="relative w-full aspect-[4/5] bg-neutral-900 dark:bg-neutral-800 rounded-3xl overflow-hidden shadow-2xl flex items-center justify-center">
                {/* Main Hero Video */}
                <video
                  src="/compressedImages/HertaAnimation.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  className="absolute inset-0 w-full h-full object-cover object-[25%_center]"
                />
              </div>
            </div>
          </Reveal>

        </div>
      </div>
    </section>
  );
};

export default Hero;
