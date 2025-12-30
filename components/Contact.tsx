import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import MagneticButton from './MagneticButton';

const SOCIAL_LINKS = [
  { name: 'X', href: 'https://x.com/honamiiart' },
  { name: 'ArtStation', href: 'https://www.artstation.com/keychainz4' },
  { name: 'Pixiv', href: 'https://www.pixiv.net/users/43277197' },
  { name: 'Instagram', href: 'https://www.instagram.com/honamiiart/' },
  { name: 'Ko-fi', href: 'https://ko-fi.com/honamiiart' },
];

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 lg:py-24 border-t border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 scroll-mt-12">
      <div className="px-6 lg:px-8 xl:px-12 3xl:px-16">
        {/* Main CTA - All centered */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.h2
            className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50 mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Let's make something
            <br />
            <span className="text-accent-500">together</span>
          </motion.h2>

          <motion.p
            className="text-lg text-neutral-500 dark:text-neutral-400 mb-8 max-w-lg"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Got a character in mind? Drop by my Discord and say hi!
          </motion.p>

          {/* Discord CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <MagneticButton
              as="a"
              href="https://discord.gg/mvzVwUjE"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 bg-accent-500 hover:bg-accent-400 text-white font-medium rounded-full transition-all duration-300 shadow-[0_0_20px_rgba(165,80,187,0.4)] hover:shadow-[0_0_35px_rgba(165,80,187,0.6)]"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.419-2.1568 2.419zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.419-2.1568 2.419z"/>
              </svg>
              Join Discord
            </MagneticButton>
          </motion.div>
        </div>

        {/* Social Links - Centered */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          {SOCIAL_LINKS.map((link) => (
            <motion.a
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-neutral-500 dark:text-neutral-400 hover:text-accent-500 dark:hover:text-accent-400 transition-colors"
              whileHover={{ y: -2 }}
            >
              {link.name}
              <ArrowUpRight size={14} />
            </motion.a>
          ))}
        </motion.div>

        {/* Footer - Centered */}
        <motion.div
          className="pt-8 border-t border-neutral-200 dark:border-neutral-800 flex flex-col md:flex-row justify-center items-center gap-2 md:gap-8 text-neutral-400 dark:text-neutral-500 text-sm text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <p>© {new Date().getFullYear()} Honamii</p>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
