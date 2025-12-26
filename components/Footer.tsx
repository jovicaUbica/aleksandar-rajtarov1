
import React from 'react';
import { Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex flex-col mb-6">
              <span className="text-2xl font-serif font-bold text-white">
                Advokat <span className="text-amber-600">Aleksandar Rajtarov</span>
              </span>
              <span className="text-[10px] uppercase tracking-widest text-slate-500">
                Osnovano 2012. godine
              </span>
            </div>
            <p className="max-w-md mb-6">
              Posvećeni smo pružanju najvišeg nivoa pravnih usluga. Naš cilj je da osiguramo pravedan ishod za svakog klijenta kroz stručnost, diskreciju i predan rad.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-slate-900 hover:text-amber-500 transition-colors rounded-full"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="p-2 bg-slate-900 hover:text-amber-500 transition-colors rounded-full"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="p-2 bg-slate-900 hover:text-amber-500 transition-colors rounded-full"><Linkedin className="w-5 h-5" /></a>
              <a href="#" className="p-2 bg-slate-900 hover:text-amber-500 transition-colors rounded-full"><Instagram className="w-5 h-5" /></a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6">Korisni Linkovi</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#pocetna" className="hover:text-amber-500 transition-colors">Početna</a></li>
              <li><a href="#o-nama" className="hover:text-amber-500 transition-colors">O Advokatu</a></li>
              <li><a href="#usluge" className="hover:text-amber-500 transition-colors">Oblasti Rada</a></li>
              <li><a href="#asistent" className="hover:text-amber-500 transition-colors">Asistent</a></li>
              <li><a href="#kontakt" className="hover:text-amber-500 transition-colors">Kontakt</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Pravne Napomene</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-amber-500 transition-colors">Politika Privatnosti</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Uslovi Korišćenja</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Kolačići</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-900 text-center text-xs">
          <p>&copy; {new Date().getFullYear()} Advokatska Kancelarija Aleksandar Rajtarov. Sva prava zadržana. | Dizajnirano sa profesionalnošću.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
