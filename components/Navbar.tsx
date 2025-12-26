import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement> | React.FormEvent, href: string) => {
    if (e) e.preventDefault();
    const id = href.replace('#', '');
    const element = document.getElementById(id);
    
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setIsOpen(false);
    }
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled || isOpen ? 'bg-white shadow-xl py-2 md:py-3' : 'bg-transparent py-4 md:py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex-shrink-0 flex flex-col group cursor-pointer" onClick={(e) => scrollToSection(e, '#pocetna')}>
            <span className={`text-lg md:text-2xl font-serif font-bold transition-colors ${scrolled || isOpen ? 'text-slate-900' : 'text-white'}`}>
              Advokat <span className="text-amber-600">A. Rajtarov</span>
            </span>
            <div className="flex items-center gap-1 md:gap-2">
              <div className={`h-[1px] flex-grow transition-all ${scrolled || isOpen ? 'bg-amber-600' : 'bg-amber-500'}`}></div>
              <span className={`text-[7px] md:text-[9px] uppercase tracking-[0.2em] md:tracking-[0.3em] font-bold ${scrolled || isOpen ? 'text-slate-500' : 'text-slate-300'}`}>
                Novi Sad • Beograd
              </span>
            </div>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-6 lg:space-x-8">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => scrollToSection(e, item.href)}
                  className={`text-[10px] lg:text-xs uppercase tracking-widest font-bold transition-all hover:text-amber-600 relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-amber-600 after:transition-all hover:after:w-full ${scrolled ? 'text-slate-600' : 'text-white/90'}`}
                >
                  {item.label}
                </a>
              ))}
              <button 
                onClick={(e) => scrollToSection(e, '#kontakt')}
                className="bg-amber-600 text-white px-5 py-2 rounded-sm text-[10px] font-bold uppercase tracking-widest hover:bg-amber-700 transition-all"
              >
                Kontakt
              </button>
            </div>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-lg transition-colors ${scrolled || isOpen ? 'text-slate-900 bg-slate-100' : 'text-white bg-white/10'}`}
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden absolute top-full left-0 w-full bg-white shadow-2xl transition-all duration-300 origin-top ${isOpen ? 'scale-y-100 opacity-100' : 'scale-y-0 opacity-0 pointer-events-none'}`}>
        <div className="px-4 py-4 space-y-1 border-t border-slate-100 max-h-[80vh] overflow-y-auto">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => scrollToSection(e, item.href)}
              className="block px-4 py-3 text-xs font-bold uppercase tracking-widest text-slate-700 hover:bg-slate-50 border-b border-slate-50"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-4">
            <button 
              onClick={(e) => scrollToSection(e, '#kontakt')}
              className="block w-full text-center bg-amber-600 text-white px-5 py-4 rounded-sm text-xs font-bold uppercase tracking-widest"
            >
              Konsultacije
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;