import { useState, useRef, FormEvent } from 'react';
import { Sparkles, Calendar, BadgeCheck, X, Check, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Header from './components/Header';
import Hero from './components/Hero';
import SearchFilter from './components/SearchFilter';
import PropertyCard from './components/PropertyCard';
import PropertyDetailModal from './components/PropertyDetailModal';
import EasiestMethod from './components/EasiestMethod';
import Footer from './components/Footer';
import { PROPERTIES_DATA, OTHER_PROPERTIES } from './data/properties';
import { Property, FilterState } from './types';

export default function App() {
  const [properties, setProperties] = useState<Property[]>(PROPERTIES_DATA);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  
  // Custom Filters State
  const [activeFilters, setActiveFilters] = useState<FilterState>({
    city: '123Street',
    type: 'Villa',
    priceRange: '€ 950.000,00'
  });

  // Modal handlers
  const [showTryNow, setShowTryNow] = useState(false);
  const [joined, setJoined] = useState(false);
  const [joinName, setJoinName] = useState('');
  const [joinEmail, setJoinEmail] = useState('');
  const [preferredStyle, setPreferredStyle] = useState('Villa');

  const propertiesSectionRef = useRef<HTMLDivElement>(null);

  // Smooth scroll helper to direct user's attention
  const handleScrollToProperties = () => {
    propertiesSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleFilterChange = (filters: FilterState) => {
    setActiveFilters(filters);
  };

  // Filter submit handler
  const handleSearchSubmit = () => {
    // Scroll smoothly to properties
    handleScrollToProperties();

    // Determine numerical limit
    let maxPrice = 950000;
    if (activeFilters.priceRange.includes('550.000')) maxPrice = 550000;
    else if (activeFilters.priceRange.includes('750.000')) maxPrice = 750000;
    else if (activeFilters.priceRange.includes('950.000')) maxPrice = 950000;
    else if (activeFilters.priceRange.includes('1.250.000')) maxPrice = 1250000;

    // Filter properties dynamically
    const filtered = OTHER_PROPERTIES.filter((p) => {
      const matchCity = activeFilters.city === '123Street' || p.city === activeFilters.city;
      const matchType = p.type === activeFilters.type;
      const matchPrice = p.price <= maxPrice;
      return matchCity && matchType && matchPrice;
    });

    setProperties(filtered);
  };

  const handleResetFilters = () => {
    setProperties(PROPERTIES_DATA);
    setActiveFilters({
      city: '123Street',
      type: 'Villa',
      priceRange: '€ 950.000,00'
    });
  };

  const handleJoinSubmit = (e: FormEvent) => {
    e.preventDefault();
    setJoined(true);
  };

  return (
    <div className="relative min-h-screen w-full bg-[#fcfdfd] text-[#1e293b] flex flex-col justify-between selection:bg-sky-500 selection:text-white overflow-hidden">
      
      {/* Absolute Header Navigation */}
      <Header 
        onTryNowClick={() => { setShowTryNow(true); setJoined(false); }} 
        onNavClick={(term) => {
          if (term === 'Home') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          } else {
            handleScrollToProperties();
          }
        }}
      />

      {/* Hero Banner Component (holding luxury glass villa background, text copy) - Expanded to full-screen width */}
      <Hero onSearchPillClick={handleScrollToProperties} />

      {/* Floating Search Filter Pill - Overlapping on the Hero bottom margin */}
      <div className="w-full relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SearchFilter 
            onFilterChange={handleFilterChange} 
            onSearchSubmit={handleSearchSubmit} 
          />
        </div>
      </div>

      {/* Main Container */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">

        {/* Core Content Segment: "Most Viewed" listings section */}
        <section 
          ref={propertiesSectionRef} 
          id="most-viewed-section" 
          className="pt-20 pb-16 text-center scroll-mt-6"
        >
          {/* Header Metadata */}
          <div className="max-w-2xl mx-auto space-y-3.5 mb-14">
            <span className="w-8 h-1 bg-[#0f2e51] rounded-full inline-block" />
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 tracking-tight leading-none">
              Most Viewed
            </h2>
            <p className="text-slate-500 text-sm md:text-[15px] leading-relaxed max-w-lg mx-auto font-medium">
              Discover a range of vacation homes worldwide. Book securely and get expert customer support for a stress-free stay.
            </p>
          </div>

          {/* listings Grid layout */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            <AnimatePresence mode="popLayout">
              {properties.length > 0 ? (
                properties.map((item) => (
                  <PropertyCard 
                    key={item.id} 
                    property={item} 
                    onSelect={(p) => setSelectedProperty(p)} 
                  />
                ))
              ) : (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="col-span-1 md:col-span-3 py-16 px-6 bg-slate-50 rounded-[2rem] border border-dashed border-slate-200 text-center max-w-xl mx-auto space-y-4"
                >
                  <HelpCircle className="w-12 h-12 text-slate-400 mx-auto" />
                  <h3 className="text-lg font-bold text-slate-800">No villas match active filters</h3>
                  <p className="text-xs text-slate-500 max-w-md mx-auto">
                    We currently do not have a <strong>{activeFilters.type}</strong> listed in <strong>{activeFilters.city === '123Street' ? 'all streets' : activeFilters.city}</strong> under <strong>{activeFilters.priceRange}</strong>.
                  </p>
                  <button
                    onClick={handleResetFilters}
                    className="px-5 py-2 rounded-full bg-slate-900 hover:bg-sky-600 text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    Reset Search Parameters
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Matching three paginator dots - Exact match */}
          <div className="flex items-center justify-center gap-2 mt-12">
            <button 
              onClick={handleResetFilters}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${properties.length === PROPERTIES_DATA.length ? 'bg-[#0f2e51] w-6' : 'bg-slate-300 hover:bg-slate-400'}`}
              title="Reset Filters"
            />
            <button 
              onClick={() => {
                // filter only Villas
                const villas = OTHER_PROPERTIES.filter(p => p.type === 'Villa');
                setProperties(villas);
              }}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${properties.length === 2 && properties[0].type === 'Villa' ? 'bg-[#0f2e51] w-6' : 'bg-slate-300 hover:bg-slate-400'}`}
              title="Filter Villas"
            />
            <button 
              onClick={() => {
                // show all
                setProperties(OTHER_PROPERTIES);
              }}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${properties.length === OTHER_PROPERTIES.length ? 'bg-[#0f2e51] w-6' : 'bg-slate-300 hover:bg-slate-400'}`}
              title="Show All Listings"
            />
          </div>

        </section>

        {/* Split bottom Section: "The Easiest Method To Find a House" */}
        <EasiestMethod onLearnMoreClick={() => { setShowTryNow(true); setJoined(false); }} />

      </main>

      {/* Elegant Footer component */}
      <Footer />

      {/* Dynamic Popups & Details Drawer Overlays */}
      <PropertyDetailModal 
        property={selectedProperty} 
        onClose={() => setSelectedProperty(null)} 
      />

      {/* The "Try Now" Interactive Onboarding Sheet */}
      <AnimatePresence>
        {showTryNow && (
          <div id="try-now-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-[2rem] p-8 max-w-md w-full shadow-2xl relative border border-slate-100 text-left"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-sky-600 uppercase tracking-widest block">Get Started VIP</span>
                  <h3 className="text-2xl font-black font-display text-slate-900 tracking-tight">Try Rent H&U Now</h3>
                </div>
                <button
                  onClick={() => setShowTryNow(false)}
                  className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {!joined ? (
                <form id="try-now-form" onSubmit={handleJoinSubmit} className="space-y-4">
                  <p className="text-slate-500 text-xs leading-relaxed">
                    Leave your details to open a premium account, unlock early access to new villa sign-ups, and receive matches filtered by your spatial and financial targets.
                  </p>

                  <div className="space-y-3">
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Your Full Name</label>
                      <input
                        type="text"
                        required
                        value={joinName}
                        onChange={(e) => setJoinName(e.target.value)}
                        placeholder="e.g. Alexander Mercer"
                        className="bg-slate-50 border border-slate-200 focus:border-sky-500 focus:bg-white rounded-xl px-4 py-3 text-xs text-slate-800 focus:outline-none w-full transition-colors"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Email Address</label>
                      <input
                        type="email"
                        required
                        value={joinEmail}
                        onChange={(e) => setJoinEmail(e.target.value)}
                        placeholder="e.g. alexander@workspace.com"
                        className="bg-slate-50 border border-slate-200 focus:border-sky-500 focus:bg-white rounded-xl px-4 py-3 text-xs text-slate-800 focus:outline-none w-full transition-colors"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Preferred Architecture</label>
                      <select
                        value={preferredStyle}
                        onChange={(e) => setPreferredStyle(e.target.value)}
                        className="bg-slate-50 border border-slate-200 focus:border-sky-500 focus:bg-white rounded-xl px-4 py-3 text-xs text-slate-800 focus:outline-none w-full transition-colors cursor-pointer"
                      >
                        <option value="Villa">Luxury Glass Villa</option>
                        <option value="House">Minimalist Suburban House</option>
                        <option value="Cottage">Lakeside Scenic Cottage</option>
                        <option value="Apartment">Sleek Urban Penthouse</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-[#0f2e51] hover:bg-[#0c243f] text-white rounded-xl text-xs font-bold tracking-widest uppercase transition-colors shadow-lg cursor-pointer mt-2"
                  >
                    Activate VIP Account Access
                  </button>
                  
                  <div className="text-[10px] text-slate-400 text-center flex items-center justify-center gap-1 mt-2">
                    <BadgeCheck className="w-3.5 h-3.5 text-emerald-500" /> Vetted 24/7 security standards.
                  </div>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-6 space-y-4"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                    <Check className="w-8 h-8 font-black" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-lg font-bold text-slate-800">You are on the VIP List!</h4>
                    <p className="text-xs text-slate-500 leading-relaxed max-w-sm mx-auto">
                      Congratulations <strong>{joinName}</strong>. Your premium profile profile is set up. We sent a certification code to <strong>{joinEmail}</strong>. Look out for customized <strong>{preferredStyle}</strong> postings arriving soon.
                    </p>
                  </div>
                  <button
                    onClick={() => setShowTryNow(false)}
                    className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
                  >
                    Enter Showroom
                  </button>
                </motion.div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
