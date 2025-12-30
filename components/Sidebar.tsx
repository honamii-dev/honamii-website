import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Home, Palette, User, Sparkles } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

interface SidebarProps {
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  activeSection: string;
}

const NAV_ITEMS = [
  { name: 'Home', href: '#home', shortcut: 'H', icon: Home },
  { name: 'Work', href: '#work', shortcut: 'W', icon: Palette },
  { name: 'About', href: '#about', shortcut: 'A', icon: User },
  { name: 'Commission', href: '#pricing', shortcut: 'C', icon: Sparkles },
];

const Sidebar: React.FC<SidebarProps> = ({ mobileMenuOpen, setMobileMenuOpen, activeSection }) => {
  // Keyboard shortcuts for navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if modifier keys are pressed (allow Ctrl+C, Ctrl+W, etc.)
      if (e.ctrlKey || e.metaKey || e.altKey) {
        return;
      }

      // Don't trigger if user is typing in an input
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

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
  }, []);

  return (
    <>
      {/* Mobile Toggle */}
      <motion.button
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="lg:hidden fixed top-4 right-4 z-50 p-2 bg-white dark:bg-neutral-800 rounded-full shadow-md hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-500"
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
          fixed inset-y-0 left-0 z-40 w-64 bg-neutral-50 dark:bg-neutral-900 border-r border-neutral-200 dark:border-neutral-800 transform transition-transform duration-300 ease-out
          ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0 lg:sticky lg:top-0 lg:h-screen lg:flex-shrink-0 lg:overflow-y-auto
        `}
      >
        <div className="h-full flex flex-col justify-between p-6">
          {/* Logo */}
          <div className="pt-1 flex items-center justify-between">
            <a href="#home" className="block outline-none group focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-accent-500 rounded-sm">
              <motion.h1
                className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 transition-opacity group-hover:opacity-70"
                whileHover={{ x: 2 }}
              >
                Hona<span className="text-neutral-400 dark:text-neutral-500">mii</span>
              </motion.h1>
            </a>
            <ThemeToggle className="hidden lg:flex" />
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

          {/* Footer Info */}
          <div className="pb-2">
            <div className="flex items-center gap-3 mb-3">
              <motion.img
                src="/compressedImages/herta_profile_picture.webp"
                alt="Honamii"
                className="w-10 h-10 rounded-full object-cover shadow-lg"
                whileHover={{ scale: 1.1 }}
              />
              <div className="text-sm">
                <p className="font-semibold text-neutral-900 dark:text-neutral-100">Honamii</p>
                <p className="text-neutral-500 dark:text-neutral-400">@honamii</p>
              </div>
            </div>
            <p className="text-xs text-neutral-400 dark:text-neutral-500 leading-relaxed">
              Character artist. Design, illustration, animation.
            </p>

            {/* Mobile Theme Toggle */}
            <div className="mt-3 lg:hidden">
              <ThemeToggle />
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
