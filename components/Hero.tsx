import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import Reveal from './Reveal';
import MagneticButton from './MagneticButton';

const useTypewriter = (text: string, speed = 60, startDelay = 500) => {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      let i = 0;
      const interval = setInterval(() => {
        i++;
        setDisplayed(text.slice(0, i));
        if (i >= text.length) {
          clearInterval(interval);
          setDone(true);
        }
      }, speed);
      return () => clearInterval(interval);
    }, startDelay);
    return () => clearTimeout(timeout);
  }, [text, speed, startDelay]);

  return { displayed, done };
};

const Hero: React.FC = () => {
  const fullText = "Hi, I'm Honamii! I bring characters to life.";
  const accentWord = 'characters';
  const accentStart = fullText.indexOf(accentWord);
  const accentEnd = accentStart + accentWord.length;
  const { displayed, done } = useTypewriter(fullText, 55, 600);

  const renderTyped = () => {
    if (displayed.length <= accentStart) {
      return <>{displayed}</>;
    }
    const before = displayed.slice(0, accentStart);
    const accent = displayed.slice(accentStart, Math.min(displayed.length, accentEnd));
    const after = displayed.length > accentEnd ? displayed.slice(accentEnd) : '';
    return <>{before}<span className="text-accent-500">{accent}</span>{after}</>;
  };

  return (
    <section id="home" className="min-h-[100dvh] flex items-center justify-center scroll-mt-12 relative overflow-hidden">
      {/* Blurred background image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/compressedImages/chibi herta_no font.jpg"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover blur-[80px] scale-110 opacity-30 dark:opacity-20"
        />
      </div>

      {/* Grain overlay */}
      <div className="absolute inset-0 z-[1] opacity-20 pointer-events-none grain" />

      {/* Content */}
      <div className="relative z-10 w-full px-6 md:px-8 xl:px-12 3xl:px-16 py-6 md:py-0">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto">

          {/* Chibi Herta - centered, smaller */}
          <Reveal>
            <div className="relative mb-4">
              <div className="absolute -inset-4 bg-gradient-to-br from-accent-500/15 via-transparent to-accent-500/10 rounded-full blur-2xl" />
              <img
                src="/compressedImages/chibi herta_no font.jpg"
                alt="Herta Chibi"
                className="relative w-28 h-28 sm:w-32 sm:h-32 lg:w-40 lg:h-40 rounded-full object-cover shadow-2xl ring-4 ring-white/30 dark:ring-neutral-800/50"
              />
            </div>
          </Reveal>

          {/* Heading */}
          <Reveal delay={100}>
            <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-50 leading-[1.1] mb-4">
              {renderTyped()}
              <span className={`inline-block w-[3px] h-[0.9em] bg-accent-500 ml-1 align-middle ${done ? 'animate-pulse' : 'animate-[blink_0.7s_step-end_infinite]'}`} />
            </h1>
          </Reveal>

          {/* Subtitle */}
          <Reveal delay={250}>
            <p className="text-lg text-neutral-500 dark:text-neutral-400 max-w-lg leading-relaxed mb-6">
              I handle everything from design to animation, so your character turns out exactly how you imagined.
            </p>
          </Reveal>

          {/* Buttons with glass effect */}
          <Reveal delay={400}>
            <div className="flex flex-wrap justify-center gap-4">
              <MagneticButton
                as="a"
                href="https://discord.gg/mvzVwUjE"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-accent-500/90 hover:bg-accent-400/90 backdrop-blur-xl text-white font-medium rounded-full transition-all duration-300 shadow-[0_0_20px_rgba(165,80,187,0.4)] hover:shadow-[0_0_35px_rgba(165,80,187,0.6)] border border-accent-400/30"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.419-2.1568 2.419zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.419-2.1568 2.419z"/>
                </svg>
                Book Commission
              </MagneticButton>

              <MagneticButton
                as="a"
                href="#work"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-white/20 dark:bg-neutral-800/30 backdrop-blur-xl border border-white/30 dark:border-neutral-600/30 text-neutral-900 dark:text-neutral-100 font-medium rounded-full transition-all duration-300 hover:bg-white/40 dark:hover:bg-neutral-700/40 shadow-lg shadow-black/5"
              >
                View Work
                <ArrowRight size={18} />
              </MagneticButton>
            </div>
          </Reveal>

        </div>
      </div>
    </section>
  );
};

export default Hero;
