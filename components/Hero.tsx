
import React from 'react';
import { ChevronDown, ShieldCheck, Award, PhoneCall } from 'lucide-react';

const Hero: React.FC = () => {
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="pocetna" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 md:pt-0">
      {/* Background with overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000"
        style={{ backgroundImage: `url('https://images.unsplash.com/photo-1589829545856-d10d557cf95f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')` }}
      >
        <div className="absolute inset-0 bg-slate-950/80 md:bg-slate-950/75"></div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto flex flex-col items-center">
        <div className="flex justify-center mb-6 animate-fade-in flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-600/20 border border-amber-600/30 text-amber-500 text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-4">
            <Award className="w-3 h-3 md:w-4 h-4" /> Elitna Pravna Zaštita
          </div>
          <div className="flex items-center gap-2 text-white/60 text-[9px] md:text-[10px] uppercase tracking-widest font-bold">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
            Dostupan za hitne upite
          </div>
        </div>
        
        <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-8xl font-serif text-white font-bold mb-6 md:mb-8 leading-tight">
          Pravda Bez <span className="text-amber-500 italic block sm:inline">Kompromisa.</span>
        </h1>
        
        <p className="text-base md:text-xl lg:text-2xl text-slate-300 mb-8 md:mb-12 max-w-3xl mx-auto font-light leading-relaxed px-2">
          Advokatska kancelarija <span className="text-white font-semibold">Aleksandar Rajtarov</span> – gde se vrhunska strategija spaja sa beskompromisnom borbom.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center items-center w-full sm:w-auto">
          <button 
            onClick={() => scrollTo('usluge')}
            className="w-full sm:w-auto group relative px-8 md:px-10 py-4 md:py-5 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-lg transition-all shadow-lg overflow-hidden"
          >
            <span className="relative z-10 flex items-center justify-center gap-2 text-sm md:text-base">
              Pregled Usluga <ShieldCheck className="w-5 h-5" />
            </span>
          </button>
          <button 
            onClick={() => scrollTo('o-nama')}
            className="w-full sm:w-auto px-8 md:px-10 py-4 md:py-5 bg-white/5 hover:bg-white/10 text-white font-bold rounded-lg backdrop-blur-md border border-white/20 transition-all text-sm md:text-base"
          >
            Biografija
          </button>
        </div>

        {/* Floating Emergency Link - Hidden on very small screens or made compact */}
        <div className="mt-10 md:mt-12 w-full flex justify-center">
            <a 
                href="tel:+381659876543" 
                className="inline-flex items-center gap-2 md:gap-3 text-amber-500 hover:text-amber-400 transition-colors font-bold uppercase tracking-widest text-[9px] md:text-xs border border-amber-500/30 px-5 md:px-6 py-3 rounded-full bg-amber-500/5"
            >
                <PhoneCall className="w-3 h-3 md:w-4 h-4" /> Hitna Pomoć: +381 65 987 6543
            </a>
        </div>

        {/* Stats - Hidden on mobile or made small */}
        <div className="mt-12 md:mt-16 flex justify-center gap-6 md:gap-12 text-slate-400 text-[10px] md:text-sm font-medium uppercase tracking-widest opacity-60">
          <div className="flex flex-col items-center gap-1 md:gap-2">
            <span className="text-lg md:text-2xl text-white font-serif">98%</span>
            <span>Uspeh</span>
          </div>
          <div className="flex flex-col items-center gap-1 md:gap-2">
            <span className="text-lg md:text-2xl text-white font-serif">15+</span>
            <span>Godina</span>
          </div>
          <div className="flex flex-col items-center gap-1 md:gap-2">
            <span className="text-lg md:text-2xl text-white font-serif">2.5k</span>
            <span>Klijenata</span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce text-white opacity-30 cursor-pointer hidden md:block" onClick={() => scrollTo('o-nama')}>
        <ChevronDown className="w-8 h-8" />
      </div>
    </section>
  );
};

export default Hero;
