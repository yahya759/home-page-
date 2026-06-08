import { Home, Compass, Landmark, ShieldCheck, HeartHandshake } from 'lucide-react';
import { motion } from 'motion/react';

interface EasiestMethodProps {
  onLearnMoreClick: () => void;
}

export default function EasiestMethod({ onLearnMoreClick }: EasiestMethodProps) {
  const values = [
    {
      icon: <Compass className="w-5 h-5 text-sky-600" />,
      bg: 'bg-sky-50',
      title: 'Intelligent Search Engine',
      desc: 'Our granular filters allow filtering by typology, precise global coordinates, and exact budget thresholds seamlessly.'
    },
    {
      icon: <Landmark className="w-5 h-5 text-indigo-600" />,
      bg: 'bg-indigo-50',
      title: 'Humble Transparent Pricing',
      desc: 'No hidden client fees or arbitrary premiums. Browse direct, verified rental figures certified by real-estate legal councils.'
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-emerald-600" />,
      bg: 'bg-emerald-50',
      title: 'Certified Real Appraisals',
      desc: 'Every listed luxury villa undergoes deep structural checking and photography verification before gaining platform status.'
    },
    {
      icon: <HeartHandshake className="w-5 h-5 text-purple-600" />,
      bg: 'bg-purple-50',
      title: 'Full Concierge Security',
      desc: 'Enjoy rapid support channels and digital contract frameworks designed to establish a pristine leasing experience.'
    }
  ];

  return (
    <section id="easiest-method-section" className="py-20 px-6 sm:px-10 md:px-14 lg:px-20 bg-white">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
        
        {/* Left Side: Modern house image crop with a translucent home floating badge */}
        <div className="w-full lg:w-1/2 relative group">
          <div className="aspect-4/3 rounded-[2.5rem] overflow-hidden bg-slate-100 border border-slate-100 shadow-xl relative">
            <img
              src="/images/house_facade.png"
              alt="Easiest Method Minimalist Architecture"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover select-none transition-transform duration-700 group-hover:scale-103"
            />
            {/* Soft dark vignette on left element image */}
            <div className="absolute inset-0 bg-slate-950/15 pointer-events-none" />

            {/* Glowing Frosted Glass House Badge overlapping image - Exact match */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="absolute -bottom-6 -right-6 lg:-bottom-8 lg:-right-8 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white/25 backdrop-blur-xl border border-white/40 flex items-center justify-center shadow-2xl z-20"
            >
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white/95 flex items-center justify-center text-[#0f2e51] shadow-lg">
                <Home className="w-8 h-8 sm:w-10 sm:h-10 text-[#0f2e51]" />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Right Side: Copy & Columns */}
        <div className="w-full lg:w-1/2 text-left flex flex-col gap-6">
          <div className="space-y-3">
            <span className="text-xs font-bold text-sky-600 uppercase tracking-widest block">Core Excellence</span>
            <h2 className="text-3xl sm:text-4xl font-black font-display text-slate-900 tracking-tight leading-none">
              The Easiest Method <br />To Find a House
            </h2>
            <p className="text-slate-500 text-sm leading-relaxed max-w-lg">
              We have re-engineered the real estate rental cycle to ensure high-end modern houses are accessible without traditional administrative hurdles.
            </p>
          </div>

          {/* Core Values Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-4">
            {values.map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="p-4 rounded-2xl border border-slate-100 hover:border-slate-200/80 hover:bg-slate-50/50 transition-all text-left flex flex-col gap-2 group/val"
              >
                <div className={`w-9 h-9 rounded-xl ${v.bg} flex items-center justify-center group-hover/val:scale-110 transition-transform duration-300`}>
                  {v.icon}
                </div>
                <h4 className="text-[13px] font-extrabold text-slate-800 tracking-tight">{v.title}</h4>
                <p className="text-[11px] text-slate-500 leading-relaxed font-medium">{v.desc}</p>
              </motion.div>
            ))}
          </div>

          <button
            onClick={onLearnMoreClick}
            className="self-start mt-4 px-6 py-2.5 rounded-full bg-slate-900 hover:bg-sky-600 text-white text-[13px] font-bold transition-all duration-300 shadow-md cursor-pointer hover:shadow-lg hover:shadow-sky-500/10 active:scale-95"
          >
            Schedule Free Walkthrough
          </button>
        </div>

      </div>
    </section>
  );
}
