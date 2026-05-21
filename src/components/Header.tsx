import { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
}

export default function Header({
  currentTab,
  setCurrentTab,
  darkMode,
  setDarkMode
}: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'disclosure', label: 'Mandatory Disclosure' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleNavClick = (tabId: string) => {
    setCurrentTab(tabId);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'glass-navbar shadow-[0_4px_30px_rgba(0,0,0,0.03)] py-3' 
        : 'bg-white/80 border-b border-gray-200/50 py-4'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          
          {/* Logo & Brand */}
          <div 
            className="flex items-center gap-3 cursor-pointer select-none group"
            onClick={() => handleNavClick('home')}
          >
            <div className="relative bg-white p-1 rounded-2xl shadow-[0_8px_16px_-4px_rgba(148,163,184,0.15)] border border-white/80 shrink-0">
              <img 
                src="https://lh3.googleusercontent.com/aida/ADBb0uj0cWD_ajf95cJV8pqHfrpNLOF89KCgT_Jutcgi1i-rKeeDJ7pCSSWpQ7kA0EIE9SIanHYNgYs8mlDwnBPJm9x3j_q6dSYFA80DWQ7M93CqTvasGtVXABuKBPHL9KlwtQR9fF3GC33mKPJmbR0IlRx-FTVeEZyz8isdmG-569es3T_5P7nGCs_j6xZU_MJd0AH1WUEmmPjb5l-YyH_zD13kmzEZxlIcSvtXMbuWHycwJ_R3HPnipx4YNnQ" 
                alt="Don Bosco Logo" 
                className="w-10 h-10 object-contain group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl font-bold font-display text-slate-950 leading-tight">
                  DON BOSCO
                </span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 font-semibold font-display tracking-wider uppercase shrink-0">
                  CBSE
                </span>
              </div>
              <p className="text-[10px] text-slate-500 tracking-wider uppercase font-medium mt-0.5">
                44 Years of Education Excellence
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {menuItems.map((item) => {
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-lg transition-all cursor-pointer ${
                    isActive
                      ? 'text-teal-600 font-bold'
                      : 'text-slate-700 hover:text-slate-955 hover:bg-slate-100/50'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.div 
                      layoutId="activeIndicator"
                      className="absolute bottom-0 left-4 right-4 h-0.5 bg-teal-500 rounded-full"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Controls Area */}
          <div className="hidden lg:flex items-center gap-4">
            
            {/* Theme Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full text-slate-500 hover:bg-gray-100 transition-colors cursor-pointer"
              title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

          </div>

          {/* Handheld Device Trigger Controls */}
          <div className="flex lg:hidden items-center gap-2">
            {/* Theme Toggle Mobile */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full text-slate-500 hover:bg-gray-100 cursor-pointer"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Mobile Menu Action */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-slate-950 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Slide-down Nav Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden w-full bg-white border-b border-gray-200 overflow-hidden shadow-xl mt-2"
          >
            <div className="px-4 pt-2 pb-6 space-y-1.5 text-center">
              {menuItems.map((item) => {
                const isActive = currentTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`block w-full text-left px-4 py-2.5 text-sm uppercase font-semibold rounded-lg tracking-wider transition-all cursor-pointer ${
                      isActive
                        ? 'bg-teal-50 text-teal-700 font-bold shadow-sm'
                        : 'text-slate-700 hover:text-slate-955 hover:bg-gray-50'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
