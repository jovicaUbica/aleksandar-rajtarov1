
import React from 'react';
import { Shield, Award, Target, Landmark, Star, CheckCircle2 } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="o-nama" className="py-16 md:py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-10 md:gap-16 mb-16 md:mb-20">
          <div className="w-full lg:w-1/2 relative">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-b-4 md:border-b-8 border-amber-600">
              <img 
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Advokat Aleksandar Rajtarov" 
                className="w-full h-[400px] md:h-[600px] object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent"></div>
              <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8 text-white">
                <p className="text-amber-500 font-bold uppercase tracking-widest text-[10px] mb-1">Osnivač Kancelarije</p>
                <h4 className="text-2xl md:text-3xl font-serif font-bold">Aleksandar Rajtarov</h4>
              </div>
            </div>
            
            {/* Dekorativni elementi - vidljivi samo na desktopu */}
            <div className="hidden md:block absolute -bottom-10 -left-10 w-64 h-64 bg-slate-100 rounded-2xl -z-0"></div>
            <div className="hidden md:block absolute -top-10 -right-10 w-40 h-40 border-[16px] border-amber-600/5 rounded-full -z-0"></div>
          </div>

          <div className="w-full lg:w-1/2">
            <h2 className="text-amber-600 text-xs md:text-sm font-bold uppercase tracking-[0.2em] md:tracking-[0.3em] mb-4">Besprekorna Karijera</h2>
            <h3 className="text-3xl md:text-5xl lg:text-6xl font-serif text-slate-900 font-bold mb-6 md:mb-8 italic leading-tight">Snaga Znanja, <br className="hidden sm:block" />Moć Iskustva.</h3>
            
            <div className="space-y-4 md:space-y-6 text-slate-600 text-base md:text-lg leading-relaxed">
              <p>
                <span className="text-slate-900 font-bold">Aleksandar Rajtarov</span> diplomirao je na <span className="text-amber-700 font-semibold underline decoration-amber-200 decoration-4">Pravnom fakultetu u Novom Sadu</span> kao jedan od najistaknutijih studenata generacije.
              </p>
              <p>
                Nakon usavršavanja u inostranstvu, Aleksandar je osnovao kancelariju koja je danas sinonim za <span className="text-slate-900 font-semibold">elitnu advokaturu</span>. Specijalnost su mu najteži sporovi visoke vrednosti.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 mt-8 md:mt-10">
              {[
                "Diplomac PF Novi Sad",
                "15+ godina prakse",
                "Korporativni sporovi",
                "Maksimalna diskrecija",
                "Strateško planiranje",
                "Besprekorna etika"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 bg-slate-50 p-3 rounded-lg border border-slate-100">
                  <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                  <span className="text-xs font-bold text-slate-800">{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-10 md:mt-12 p-6 md:p-8 bg-slate-900 rounded-xl md:rounded-2xl shadow-2xl relative overflow-hidden group">
              <p className="text-white font-serif italic text-lg md:text-xl leading-relaxed relative z-10">
                "U sudnici se ne pobeđuje glasnošću, već argumentom koji je nemoguće oboriti."
              </p>
              <div className="mt-4 md:mt-6 flex items-center gap-4 relative z-10">
                <div className="h-[1px] md:h-[2px] w-8 md:w-12 bg-amber-600"></div>
                <p className="font-bold text-amber-500 uppercase tracking-widest text-[10px]">A. Rajtarov, L.L.M.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
