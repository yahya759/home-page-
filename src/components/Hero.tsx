import { useState } from 'react';
import { ArrowRight, Sun, Moon } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onSearchPillClick: () => void;
}

export default function Hero({ onSearchPillClick }: HeroProps) {
  const [isDusk, setIsDusk] = useState(true);

  return (
    <div 
      id="hero-container"
      className="relative w-full min-h-[660px] sm:min-h-[700px] md:min-h-[760px] lg:min-h-[845px] overflow-hidden flex flex-col justify-end pb-32 md:pb-40 text-white shadow-xl"
    >
      {/* Background Image holding the Dusk Villa Visual Asset (Fades on toggle) */}
      <img
        src="/images/villa_dusk.png"
        alt="Luxury Modern Architecture at Dusk"
        referrerPolicy="no-referrer"
        className={`absolute inset-0 w-full h-full object-cover select-none pointer-events-none transition-all duration-1000 ease-out ${
          isDusk ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
        }`}
      />

      {/* Background Image holding the Daytime Ocean Breeze Villa Asset (Fades on toggle) */}
      <img
        src="/images/villa_day.png"
        alt="Luxury Modern Architecture in Daytime"
        referrerPolicy="no-referrer"
        className={`absolute inset-0 w-full h-full object-cover select-none pointer-events-none transition-all duration-1000 ease-out ${
          !isDusk ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
        }`}
      />
      
      {/* Dark Vignette Overlay for Premium Readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0b1320] via-[#0b1320]/45 to-black/15 pointer-events-none transition-colors duration-1000" />
      
      {/* Hero Interactive Text & Overlay Content - Centered max-w-7xl matching the site body */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left flex flex-col gap-6 mb-12 sm:mb-16">
        <motion.h1 
          key={isDusk ? 'dusk-title' : 'day-title'}
          initial={{ opacity: 0, y: 15, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-[70px] font-extrabold font-display leading-[1.08] tracking-tight text-white drop-shadow-sm"
        >
          Finding Your New <br className="hidden sm:inline" /> Home Is Simple
        </motion.h1>

        <motion.p 
          key={isDusk ? 'dusk-desc' : 'day-desc'}
          initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="text-white/80 text-sm sm:text-base md:text-[17px] leading-relaxed tracking-wide font-normal max-w-lg"
        >
          RentHomes.com is your go to destination for finding the perfect rental home to suit your needs. With thousands of property listings across the United States, and Europe.
        </motion.p>

        {/* Search Pill Component */}
        <motion.div 
          key={isDusk ? 'dusk-btn' : 'day-btn'}
          initial={{ opacity: 0, scale: 0.95, filter: 'blur(3px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 0.6, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="self-start mt-2"
        >
          <button
            id="hero-quick-search-btn"
            onClick={onSearchPillClick}
            className="flex items-center gap-6 bg-white/10 hover:bg-white/20 backdrop-blur-xl border border-white/25 hover:border-white/40 pl-6 pr-3 py-1.5 rounded-full text-white cursor-pointer transition-all duration-300 shadow-lg group hover:translate-x-1 active:scale-95"
          >
            <span className="text-xs font-semibold uppercase tracking-widest text-[#f8fafc]/90">
              Search
            </span>
            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#0f172a] shadow transition-transform duration-300 group-hover:translate-x-1 group-hover:scale-105">
              <ArrowRight className="w-4 h-4" />
            </div>
          </button>
        </motion.div>
      </div>

      {/* Interactive 3D Glassmorphism Toggle widget exactly matching the uploaded image */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-2 flex flex-col items-center sm:items-start justify-center gap-2">
        <div className="flex items-center gap-3 bg-black/15 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/10 shadow-sm">
          <span className={`text-[10px] font-bold uppercase tracking-widest transition-all duration-300 ${!isDusk ? 'text-sky-300 font-extrabold drop-shadow-md' : 'text-slate-400'}`}>
            Day
          </span>
          
          {/* Glass Toggle Pill Switch (Exact image copy) */}
          <div
            id="atmosphere-3d-toggle-switch"
            onClick={() => setIsDusk(!isDusk)}
            className="relative w-[84px] h-[42px] rounded-full p-[2.5px] bg-slate-900/30 backdrop-blur-lg border-2 border-white/35 shadow-[0_4px_16px_rgba(14,165,233,0.15),inset_0_2px_4px_rgba(255,255,255,0.3)] hover:border-white/50 cursor-pointer select-none transition-all duration-300 hover:scale-[1.04] active:scale-95 group"
            title="Toggle Villa Ambience (Dusk / Day)"
          >
            {/* Double Border/Liner Effect inside the capsule */}
            <div className="w-full h-full rounded-full border border-white/15 flex items-center relative overflow-hidden bg-white/5">
              
              {/* Sliding 3D Glass Sphere Thumb */}
              <motion.div
                layout
                animate={{ x: isDusk ? 40 : 0 }}
                transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                className={`relative w-[34px] h-[34px] rounded-full flex items-center justify-center transition-all duration-300 select-none ${
                  isDusk 
                    ? 'bg-gradient-to-br from-[#00ffff] via-[#00c5cd] to-[#0ea5e9] shadow-[0_0_18px_rgba(0,255,210,0.85),inset_1.5px_1.5px_3.5px_rgba(255,255,255,0.7),inset_-1.5px_-1.5px_3.5px_rgba(0,0,0,0.3)]' 
                    : 'bg-white/15 backdrop-blur-md border border-white/45 shadow-[inset_1.5px_1.5px_3px_rgba(255,255,255,0.55),inset_-1.5px_-1.5px_3px_rgba(0,0,0,0.15)]'
                }`}
              >
                {/* Embedded Icon inside the sphere */}
                {isDusk ? (
                  <Moon className="w-3.5 h-3.5 text-white animate-pulse" />
                ) : (
                  <Sun className="w-3.5 h-3.5 text-white/90" />
                )}

                {/* Spherical Reflection Highlight Overlay */}
                <div className="absolute inset-[2.5px] rounded-full bg-gradient-to-tr from-transparent to-white/60 opacity-70 blur-[0.25px] pointer-events-none" />
                <div className="absolute top-[2.5px] left-[5px] w-2.5 h-1.2 rounded-full bg-white/50 rotate-[-15deg] pointer-events-none" />
              </motion.div>
            </div>
          </div>

          <span className={`text-[10px] font-bold uppercase tracking-widest transition-all duration-300 ${isDusk ? 'text-turquoise-glow font-extrabold drop-shadow-md' : 'text-slate-400'}`}>
            Dusk
          </span>
        </div>
      </div>
    </div>
  );
}
