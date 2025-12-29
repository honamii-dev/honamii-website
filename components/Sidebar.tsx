import React from 'react';
import { Menu, X } from 'lucide-react';

interface SidebarProps {
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
}

const NAV_ITEMS = [
  { name: 'Home', href: '#home' },
  { name: 'Work', href: '#work' },
  { name: 'Services', href: '#services' },
  { name: 'Commission', href: '#pricing' },
  { name: 'Contact', href: '#contact' },
];

const Sidebar: React.FC<SidebarProps> = ({ mobileMenuOpen, setMobileMenuOpen }) => {
  return (
    <>
      {/* Mobile Toggle */}
      <button 
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="lg:hidden fixed top-4 right-4 z-50 p-2 bg-white rounded-full shadow-md hover:bg-neutral-100 transition-colors focus:outline-none focus:ring-2 focus:ring-neutral-900"
        aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
        aria-expanded={mobileMenuOpen}
        aria-controls="mobile-navigation"
      >
        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Backdrop Overlay */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-30 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar Container */}
      <aside 
        id="mobile-navigation"
        className={`
          fixed inset-y-0 left-0 z-40 w-64 bg-neutral-50 border-r border-neutral-200 transform transition-transform duration-300 ease-luxury
          ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0 lg:sticky lg:top-0 lg:h-screen lg:flex-shrink-0 lg:overflow-y-auto
        `}
      >
        <div className="h-full flex flex-col justify-between p-8">
          {/* Logo */}
          <div className="pt-2">
            <a href="#home" className="block outline-none group focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-neutral-900 rounded-sm">
              <h1 className="text-2xl font-bold tracking-tight text-neutral-900 transition-opacity group-hover:opacity-70">
                Hona<span className="text-neutral-400">mii</span>
              </h1>
            </a>
          </div>

          {/* Navigation */}
          <nav className="flex-1 flex flex-col justify-center space-y-6">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="group flex items-center text-lg font-medium text-neutral-500 hover:text-neutral-900 transition-colors outline-none focus-visible:text-neutral-900"
              >
                <span className="relative overflow-hidden inline-block transition-transform duration-300 ease-luxury group-hover:translate-x-2">
                    {item.name}
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-turquoise-500 transform scale-x-0 transition-transform duration-300 ease-luxury group-hover:scale-x-100 origin-left"></span>
                </span>
              </a>
            ))}
          </nav>

          {/* Footer Info */}
          <div className="pb-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-neutral-300 flex items-center justify-center text-xs font-bold text-neutral-600">
                H
              </div>
              <div className="text-sm">
                <p className="font-semibold text-neutral-900">Honamii</p>
                <p className="text-neutral-500">@honamii</p>
              </div>
            </div>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Illustrator & Character Designer.<br/>
              Based in Tokyo.
            </p>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;