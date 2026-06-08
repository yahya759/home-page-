import { useState } from 'react';
import { Home, Phone, Mail, MapPin, ShieldQuestion, Info, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  onTryNowClick: () => void;
  onNavClick: (term: string) => void;
}

export default function Header({ onTryNowClick, onNavClick }: HeaderProps) {
  const [activeNav, setActiveNav] = useState('Home');
  const [showContacts, setShowContacts] = useState(false);
  const [showLocation, setShowLocation] = useState(false);
  const [showSupport, setShowSupport] = useState(false);
  const [showAbout, setShowAbout] = useState(false);

  const navItems = [
    { name: 'Home', onClick: () => { setActiveNav('Home'); onNavClick('Home'); } },
    { name: 'Contacts', onClick: () => { setActiveNav('Contacts'); setShowContacts(true); } },
    { name: 'Support', onClick: () => { setActiveNav('Support'); setShowSupport(true); } },
    { name: 'Location', onClick: () => { setActiveNav('Location'); setShowLocation(true); } },
    { name: 'About us', onClick: () => { setActiveNav('About us'); setShowAbout(true); } },
  ];

  return (
    <>
      <header id="app-header" className="absolute top-0 left-0 right-0 z-50 px-6 py-5 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <div id="header-logo" className="flex items-center gap-2 cursor-pointer group" onClick={() => { setActiveNav('Home'); onNavClick('Home'); }}>
          <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 transition-all duration-300 group-hover:bg-white/25">
            <Home className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold font-display tracking-tight text-white transition-opacity duration-300 group-hover:opacity-90">
            Rent H&U
          </span>
        </div>

        {/* Navigation */}
        <nav id="header-nav" className="hidden md:flex items-center gap-8 bg-black/10 backdrop-blur-lg px-8 py-2.5 rounded-full border border-white/10 shadow-lg">
          {navItems.map((item) => (
            <button
              id={`nav-btn-${item.name.toLowerCase().replace(' ', '-')}`}
              key={item.name}
              onClick={item.onClick}
              className={`text-[14px] font-medium tracking-wide transition-all duration-300 cursor-pointer relative py-1 px-1 ${
                activeNav === item.name ? 'text-white font-semibold' : 'text-slate-300 hover:text-white'
              }`}
            >
              {item.name}
              {activeNav === item.name && (
                <motion.div
                  layoutId="activeNavIndicator"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-sky-400 rounded-full"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </nav>

        {/* Action Button */}
        <div id="header-cta">
          <button
            id="try-now-button"
            onClick={onTryNowClick}
            className="px-6 py-2.5 rounded-full bg-white/10 hover:bg-white text-white hover:text-slate-900 border border-white/35 hover:border-white text-[14px] font-medium transition-all duration-300 cursor-pointer flex items-center gap-1.5 shadow-lg active:scale-95 group"
          >
            Try now
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </header>

      {/* Slide-In Modal Overlays for Header Menu Items to Make Them 100% Functional */}
      <AnimatePresence>
        {/* Contact Us Panel */}
        {showContacts && (
          <div id="contacts-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-[2rem] p-8 max-w-md w-full shadow-2xl relative border border-slate-100"
            >
              <h3 className="text-2xl font-bold font-display text-slate-900 mb-6 flex items-center gap-2">
                <Phone className="w-6 h-6 text-sky-500" />
                Contact Office
              </h3>
              <p className="text-slate-500 mb-6 text-sm">
                Connect with our premium luxury leasing specialists or drop by our showroom at your convenience.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl hover:bg-slate-100/70 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-sky-100 flex items-center justify-center text-sky-600">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-slate-400">Plaza Office</h4>
                    <p className="text-sm font-semibold text-slate-800">+1 (800) 555-7368</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl hover:bg-slate-100/70 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-600">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-slate-400">Leasing Services</h4>
                    <p className="text-sm font-semibold text-slate-800">leasing@renthandu.com</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl hover:bg-slate-100/70 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center text-purple-600">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-slate-400">Headquarters</h4>
                    <p className="text-sm font-semibold text-slate-800">777 Fifth Avenue, NY, USA</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowContacts(false)}
                  className="flex-1 py-3 text-center bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-sm font-semibold transition-colors cursor-pointer"
                >
                  Dismiss Callout
                </button>
              </div>
            </motion.div>
          </div>
        )}

        {/* Location Info Panel */}
        {showLocation && (
          <div id="location-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-[2rem] p-8 max-w-lg w-full shadow-2xl relative border border-slate-100"
            >
              <h3 className="text-2xl font-bold font-display text-slate-900 mb-4 flex items-center gap-2">
                <MapPin className="w-6 h-6 text-sky-500" />
                Featured Locations
              </h3>
              <p className="text-slate-500 mb-6 text-sm">
                We handle hand-selected premium listings and properties across these high-demand global centers:
              </p>

              <div className="grid grid-cols-2 gap-3 mb-6">
                {['New York City', 'Los Angeles', 'San Francisco', 'Miami Beach', 'London Chelsea', 'French Riviera'].map((loc) => (
                  <div key={loc} className="p-3 bg-slate-50 rounded-xl border border-slate-100/80 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span className="text-xs font-semibold text-slate-700">{loc}</span>
                  </div>
                ))}
              </div>

              {/* A beautiful visual miniature map block */}
              <div className="h-40 rounded-2xl bg-sky-50 border border-sky-100 relative overflow-hidden flex items-center justify-center mb-6">
                <div className="absolute inset-0 bg-[radial-gradient(#0ea5e9_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />
                <div className="z-10 text-center px-4">
                  <MapPin className="w-8 h-8 text-sky-500 mx-auto mb-2 animate-bounce" />
                  <p className="text-xs font-bold text-sky-800">Worldwide Premium Ingress Networks Activated</p>
                  <p className="text-[10px] text-sky-600">Cross-reference active real-estate databases</p>
                </div>
              </div>

              <button
                onClick={() => setShowLocation(false)}
                className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-sm font-semibold transition-colors cursor-pointer"
              >
                Close Location Map
              </button>
            </motion.div>
          </div>
        )}

        {/* Support Panel */}
        {showSupport && (
          <div id="support-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-[2rem] p-8 max-w-md w-full shadow-2xl relative border border-slate-100"
            >
              <h3 className="text-2xl font-bold font-display text-slate-900 mb-4 flex items-center gap-2">
                <ShieldQuestion className="w-6 h-6 text-sky-500" />
                Concierge Support
              </h3>
              <p className="text-slate-500 mb-6 text-xs">
                Have questions about modern tenant screening, lease agreements, or digital tours? We are at your service.
              </p>

              <div className="space-y-3 mb-6 text-left">
                {[
                  { q: 'How do I schedule a physical or digital walkthrough?', a: 'Click any rental card below and press the contact button to book instant slots.' },
                  { q: 'What is the required security deposit standard?', a: 'Typically equivalent to one month’s base rent, locked securely in client trust accounts.' },
                  { q: 'Are utility charges included inside the visual pricing?', a: 'Utility models vary per property. Check specifications overview inside individual villa pages.' }
                ].map((faq, idx) => (
                  <div key={idx} className="p-3.5 bg-slate-50 rounded-xl text-slate-700">
                    <h4 className="text-xs font-bold text-slate-900 mb-1 flex items-start gap-1">
                      <span className="text-sky-500">Q:</span> {faq.q}
                    </h4>
                    <p className="text-[11px] text-slate-500 leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>

              <button
                onClick={() => setShowSupport(false)}
                className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-sm font-semibold transition-colors cursor-pointer"
              >
                Resolve Support Hub
              </button>
            </motion.div>
          </div>
        )}

        {/* About Us Panel */}
        {showAbout && (
          <div id="about-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-[2rem] p-8 max-w-md w-full shadow-2xl relative border border-slate-100"
            >
              <h3 className="text-2xl font-bold font-display text-slate-900 mb-4 flex items-center gap-2">
                <Info className="w-6 h-6 text-sky-500" />
                About Rent H&U
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">
                Founded with a simple vision to modernize residential rentals, <strong>Rent H&U</strong> connects discerning tenants with breathtaking, architecturally refined luxury estates, private villas, and Lakeside retreats.
              </p>
              <p className="text-slate-500 text-xs leading-relaxed mb-6">
                All property portfolios are vetted by seasoned real estate inspectorial councils to secure premium standards of security, location convenience, energy efficiency, and modern smart amenities.
              </p>

              <div className="flex justify-between items-center p-4 bg-slate-50 rounded-2xl border border-slate-100 mb-6">
                <div className="text-center">
                  <p className="text-2xl font-extrabold text-sky-600">9K+</p>
                  <p className="text-[10px] font-semibold text-slate-400 uppercase">Rentals Placed</p>
                </div>
                <div className="h-8 w-px bg-slate-200" />
                <div className="text-center">
                  <p className="text-2xl font-extrabold text-indigo-600">99.2%</p>
                  <p className="text-[10px] font-semibold text-slate-400 uppercase">Satisfied Rate</p>
                </div>
                <div className="h-8 w-px bg-slate-200" />
                <div className="text-center">
                  <p className="text-2xl font-extrabold text-purple-600">24/7</p>
                  <p className="text-[10px] font-semibold text-slate-400 uppercase">VIP Support</p>
                </div>
              </div>

              <button
                onClick={() => setShowAbout(false)}
                className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-sm font-semibold transition-colors cursor-pointer"
              >
                Close Biography
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
