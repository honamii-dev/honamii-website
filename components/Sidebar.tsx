import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Home, Palette, User, ShoppingBag } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

interface SidebarProps {
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  activeSection: string;
}

const NAV_ITEMS = [
  { name: 'Home', href: '#home', shortcut: 'H', icon: Home },
  { name: 'Gallery', href: '#work', shortcut: 'G', icon: Palette },
  { name: 'About', href: '#about', shortcut: 'A', icon: User },
  { name: 'Commission', href: '#pricing', shortcut: 'C', icon: ShoppingBag },
];

const Sidebar: React.FC<SidebarProps> = ({ mobileMenuOpen, setMobileMenuOpen, activeSection }) => {
  // Keyboard shortcuts for navigation + Esc to close mobile menu
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
        return;
      }

      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      const key = e.key.toUpperCase();
      const navItem = NAV_ITEMS.find(item => item.shortcut === key);

      if (navItem) {
        e.preventDefault();
        const element = document.querySelector(navItem.href);
        element?.scrollIntoView({ behavior: 'smooth' });
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen, setMobileMenuOpen]);

  return (
    <>
      {/* Mobile Toggle */}
      <motion.button
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="lg:hidden fixed top-4 right-4 z-50 p-3 bg-white/80 dark:bg-neutral-800/80 backdrop-blur-xl rounded-full shadow-lg hover:bg-white dark:hover:bg-neutral-700 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-500"
        aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
        aria-expanded={mobileMenuOpen}
        aria-controls="mobile-navigation"
        whileTap={{ scale: 0.95 }}
      >
        <AnimatePresence mode="wait">
          {mobileMenuOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X size={22} className="text-neutral-900 dark:text-neutral-100" />
            </motion.div>
          ) : (
            <motion.div
              key="menu"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Menu size={22} className="text-neutral-900 dark:text-neutral-100" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Mobile Backdrop Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/20 dark:bg-black/40 backdrop-blur-sm z-30 lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* Sidebar Container */}
      <aside
        id="mobile-navigation"
        className={`
          fixed inset-y-0 left-0 z-40 w-64 bg-neutral-50/90 dark:bg-neutral-900/90 backdrop-blur-xl border-r border-neutral-200/60 dark:border-neutral-800/60 transform transition-transform duration-300 ease-out
          ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0 lg:sticky lg:top-0 lg:h-screen lg:flex-shrink-0 lg:overflow-y-auto
        `}
      >
        <div className="h-full flex flex-col justify-between p-6">
          {/* Logo Brand */}
          <div className="pt-1">
            <a href="#home" className="flex items-center gap-3 outline-none group focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-accent-500 rounded-sm">
              <motion.img
                src="/compressedImages/herta_profile_picture.webp"
                alt="Honamii"
                className="w-10 h-10 rounded-full object-cover shadow-lg"
                whileHover={{ scale: 1.1 }}
              />
              <div className="leading-tight">
                <motion.span
                  className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 transition-opacity group-hover:opacity-70 block"
                  whileHover={{ x: 2 }}
                >
                  Hona<span className="text-accent-500">mii</span>
                </motion.span>
                <span className="text-xs text-neutral-500 dark:text-neutral-400 -mt-0.5 block">Character Artist</span>
              </div>
            </a>
          </div>

          {/* Navigation */}
          <nav className="flex-1 flex flex-col justify-center space-y-5">
            {NAV_ITEMS.map((item, index) => {
              const Icon = item.icon;
              const sectionId = item.href.replace('#', '');
              const isActive = activeSection === sectionId;

              return (
                <motion.a
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`group flex items-center gap-3 text-lg font-medium transition-colors outline-none ${
                    isActive
                      ? 'text-accent-500'
                      : 'text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100'
                  }`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ x: 6 }}
                >
                  <Icon size={18} className={`transition-colors ${isActive ? 'text-accent-500' : 'text-neutral-400 dark:text-neutral-500 group-hover:text-accent-500'}`} />
                  <span className="relative overflow-hidden inline-block">
                    {item.name}
                    <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-accent-500 transform transition-transform duration-300 ease-out origin-left ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
                  </span>
                </motion.a>
              );
            })}
          </nav>

          {/* Footer CTA */}
          <div className="pb-2 space-y-3">
            <div className="flex items-center gap-2">
              <motion.a
                href="https://discord.gg/mvzVwUjE"
                target="_blank"
                rel="noreferrer"
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:text-accent-500 dark:hover:text-accent-400 hover:border-accent-500 dark:hover:border-accent-500 font-medium rounded-full transition-all duration-300"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.419-2.1568 2.419zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.419-2.1568 2.419z"/>
                </svg>
                DM me
              </motion.a>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
