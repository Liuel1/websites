import { useState, useEffect } from 'react';
import { Sparkles, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'Reviews', href: '#reviews' },
  ];

  const scrollTo = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const headerHeight = 80;
      const top = element.getBoundingClientRect().top + window.scrollY - headerHeight;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-background/95 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 max-w-7xl flex items-center justify-between">
        <button 
          className="flex items-center gap-2 cursor-pointer bg-transparent border-0 p-0"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Double T Cleaning Service — scroll to top"
        >
          <Sparkles className="h-6 w-6 text-accent" />
          <span className="font-extrabold text-2xl tracking-tight text-primary">DOUBLE T</span>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.name}>
                <button 
                  onClick={() => scrollTo(link.href)}
                  className="text-sm font-semibold text-foreground/80 hover:text-accent transition-colors"
                >
                  {link.name}
                </button>
              </li>
            ))}
          </ul>
          <button 
            onClick={() => scrollTo('#quote')}
            className="bg-accent text-accent-foreground px-6 py-2.5 rounded-md font-bold text-sm hover:bg-accent/90 transition-colors shadow-sm"
          >
            Free Quote
          </button>
        </nav>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-foreground p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-background border-b border-border shadow-lg md:hidden overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <button 
                  key={link.name}
                  onClick={() => scrollTo(link.href)}
                  className="text-left text-lg font-semibold text-foreground/90 py-2 border-b border-border/50"
                >
                  {link.name}
                </button>
              ))}
              <button 
                onClick={() => scrollTo('#quote')}
                className="bg-accent text-accent-foreground px-6 py-4 rounded-md font-bold text-center mt-4 w-full shadow-sm"
              >
                Free Quote
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
