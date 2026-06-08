import { Home, Mail, Phone, MapPin, Compass, ShieldCheck } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="app-footer" className="bg-[#0b1320] text-slate-400 py-16 px-6 md:px-14 lg:px-20 border-t border-slate-800">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 text-left">
        
        {/* Brand Information */}
        <div className="space-y-4 col-span-1 md:col-span-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-sky-500 flex items-center justify-center text-white">
              <Home className="w-4.5 h-4.5" />
            </div>
            <span className="text-lg font-bold font-display text-white tracking-tight">Rent H&U</span>
          </div>
          <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
            Finding your new luxury home is simple. We aggregate premium residences, villas, and modern cottages, offering 3D digital tours, vetted pricing, and streamlined legal contracts worldwide.
          </p>
          <div className="flex items-center gap-6 pt-2">
            <span className="text-[11px] font-semibold text-sky-400 flex items-center gap-1">
              <Compass className="w-3.5 h-3.5" /> Worldwide Networks
            </span>
            <span className="text-[11px] font-semibold text-emerald-400 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> Verified Portals
            </span>
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-3.5">
          <h4 className="text-white text-xs font-bold uppercase tracking-wider">Lifestyles</h4>
          <ul className="space-y-2 text-xs font-semibold">
            <li><a href="#hero-container" className="hover:text-white transition-colors">Residential Villas</a></li>
            <li><a href="#hero-container" className="hover:text-white transition-colors">Lakeside Cottages</a></li>
            <li><a href="#hero-container" className="hover:text-white transition-colors">Modern Penthouses</a></li>
            <li><a href="#hero-container" className="hover:text-white transition-colors">Eco-Sustain Houses</a></li>
          </ul>
        </div>

        {/* Real Contacts */}
        <div className="space-y-3.5">
          <h4 className="text-white text-xs font-bold uppercase tracking-wider">Contact Showroom</h4>
          <ul className="space-y-3 text-xs">
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-sky-400 flex-shrink-0" />
              <span>+1 (800) 555-7368</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-sky-400 flex-shrink-0" />
              <span className="hover:text-white transition-colors">leasing@renthandu.com</span>
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-sky-400 flex-shrink-0" />
              <span>777 Fifth Avenue, NY, USA</span>
            </li>
          </ul>
        </div>

      </div>

      {/* Copy note */}
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium text-slate-500">
        <p>© {currentYear} Rent H&U. All rights worldwide reserved. Made with visual exactitude matching.</p>
        <div className="flex gap-6">
          <a href="#priv" className="hover:text-slate-300 transition-colors">Privacy Charter</a>
          <span>•</span>
          <a href="#serv" className="hover:text-slate-300 transition-colors">Terms of Lease</a>
        </div>
      </div>
    </footer>
  );
}
