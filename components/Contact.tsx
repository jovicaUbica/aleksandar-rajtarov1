
import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="kontakt" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="w-full lg:w-1/2">
            <h2 className="text-amber-600 text-sm font-bold uppercase tracking-widest mb-2">Kontakt</h2>
            <h3 className="text-3xl md:text-5xl font-serif text-slate-900 font-bold mb-8 italic">Zakažite Konsultacije</h3>
            
            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="p-4 bg-slate-50 rounded-full text-amber-600">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Naša Kancelarija</h4>
                  <p className="text-slate-600">Bulevar Kralja Aleksandra 15, 11000 Beograd, Srbija</p>
                </div>
              </div>
              
              <div className="flex items-start gap-6">
                <div className="p-4 bg-slate-50 rounded-full text-amber-600">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Telefon</h4>
                  <p className="text-slate-600 font-medium">+381 11 987 6543</p>
                  <p className="text-slate-600 font-medium">+381 65 987 6543</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="p-4 bg-slate-50 rounded-full text-amber-600">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Email</h4>
                  <p className="text-slate-600">office@advokat-rajtarov.rs</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="p-4 bg-slate-50 rounded-full text-amber-600">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Radno Vreme</h4>
                  <p className="text-slate-600">Ponedeljak - Petak: 09:00 - 17:00</p>
                  <p className="text-slate-600 text-amber-600 font-medium">Vikendom po dogovoru</p>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-1/2">
            <div className="bg-slate-50 p-8 md:p-12 rounded-2xl shadow-sm border border-slate-100">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Ime i Prezime</label>
                    <input type="text" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-amber-600 focus:border-transparent outline-none transition-all" placeholder="Petar Petrović" required />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Email Adresa</label>
                    <input type="email" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-amber-600 focus:border-transparent outline-none transition-all" placeholder="petar@example.com" required />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Telefon</label>
                  <input type="tel" className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-amber-600 focus:border-transparent outline-none transition-all" placeholder="+381 6X XXX XXXX" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Oblast Rada / Predmet</label>
                  <select className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-amber-600 focus:border-transparent outline-none transition-all bg-white">
                    <option value="">Izaberite oblast...</option>
                    <option>Građansko pravo</option>
                    <option>Privredno pravo</option>
                    <option>Nepokretnosti i Izgradnja</option>
                    <option>Krivično i Prekršajno</option>
                    <option>Radno pravo</option>
                    <option>Porodično i Nasledno</option>
                    <option>IT Pravo i GDPR</option>
                    <option>Naknada štete</option>
                    <option>Naplata potraživanja</option>
                    <option>Ostalo</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Ukratko o Vašem Slučaju</label>
                  <textarea rows={4} className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-amber-600 focus:border-transparent outline-none transition-all" placeholder="Opišite vaš pravni problem..."></textarea>
                </div>
                <button type="submit" className="w-full bg-slate-900 text-white font-bold py-4 rounded-lg hover:bg-slate-800 transition-all transform hover:scale-[1.02] shadow-lg">
                  Pošaljite Upit
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
