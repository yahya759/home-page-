import { useState, FormEvent } from 'react';
import { X, Bed, Bath, MapPin, DollarSign, Calendar, MessageSquare, ShieldCheck, Sparkles, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Property } from '../types';
import { formatCurrency } from './PropertyCard';

interface PropertyDetailModalProps {
  property: Property | null;
  onClose: () => void;
}

export default function PropertyDetailModal({ property, onClose }: PropertyDetailModalProps) {
  const [scheduled, setScheduled] = useState(false);
  const [userName, setUserName] = useState('');
  const [userPhone, setUserPhone] = useState('');
  const [selectedDate, setSelectedDate] = useState('');

  if (!property) return null;

  const handleBookingSubmit = (e: FormEvent) => {
    e.preventDefault();
    setScheduled(true);
  };

  return (
    <AnimatePresence>
      <div 
        id="property-detail-modal-root" 
        className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-md flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          id="detail-modal-container"
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', duration: 0.5 }}
          className="bg-white rounded-[2rem] max-w-4xl w-full overflow-hidden shadow-2xl border border-slate-100/80 my-8 cursor-default flex flex-col md:flex-row"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Left Block: Image, Badges */}
          <div className="md:w-1/2 relative bg-slate-900 min-h-[300px] md:min-h-full flex flex-col justify-end">
            <img
              src={property.image}
              alt={property.title}
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-transparent" />
            
            {/* Badges Overlay */}
            <div className="absolute top-4 left-4 z-10 flex flex-wrap gap-2">
              <span className="bg-sky-500/90 backdrop-blur-md text-white font-bold text-[10px] tracking-wider uppercase px-3 py-1.5 rounded-full shadow-lg">
                ★ Most Viewed
              </span>
              <span className="bg-black/40 backdrop-blur-md text-white font-semibold text-[10px] tracking-wider uppercase px-3 py-1.5 rounded-full border border-white/20">
                {property.type}
              </span>
            </div>

            {/* Visual Metadata Footer (on image) */}
            <div className="relative p-6 z-10 text-white">
              <p className="text-xs font-bold text-sky-400 uppercase tracking-widest mb-1">{property.city} Real Estate</p>
              <h3 className="text-2xl font-extrabold font-display leading-tight">{property.title}</h3>
              <p className="text-sm font-semibold text-white/90 mt-2 flex items-center gap-1">
                <MapPin className="w-4 h-4 text-sky-400 flex-shrink-0" />
                {property.location}
              </p>
            </div>
          </div>

          {/* Right Block: Content, Scheduler form */}
          <div className="md:w-1/2 p-6 md:p-8 flex flex-col justify-between max-h-[90vh] overflow-y-auto">
            {/* Header / Dismiss */}
            <div className="flex justify-between items-start mb-6 border-b border-slate-100 pb-4">
              <div>
                <span className="text-slate-400 text-xs font-semibold tracking-wider uppercase">Property Overview</span>
                <p className="text-2xl font-black text-slate-900 tracking-tight mt-1">
                  {formatCurrency(property.price)}
                </p>
              </div>
              <button
                id="close-modal-btn"
                onClick={onClose}
                className="w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Overview / Story Specs */}
            <div className="space-y-4 text-left">
              <p className="text-slate-600 text-sm leading-relaxed">
                {property.description}
              </p>

              {/* Real Stats Indices grid */}
              <div className="grid grid-cols-2 gap-3 pb-6 border-b border-slate-100">
                <div className="p-3 bg-slate-50 rounded-xl flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-sky-100 flex items-center justify-center text-sky-600">
                    <Bed className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold text-slate-400 uppercase">Bedrooms</h4>
                    <p className="text-sm font-bold text-slate-800">{property.beds} Rooms</p>
                  </div>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center text-indigo-600">
                    <Bath className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold text-slate-400 uppercase">Bathrooms</h4>
                    <p className="text-sm font-bold text-slate-800">{property.baths} Bath</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Consultation / Booking Section */}
            <div className="mt-6 bg-[#0f2e51]/5 border border-[#0f2e51]/10 rounded-2xl p-5">
              {!scheduled ? (
                <form id="booking-agent-form" onSubmit={handleBookingSubmit} className="space-y-3">
                  <div className="flex items-center gap-2 text-slate-800 mb-2">
                    <Sparkles className="w-4 h-4 text-amber-500" />
                    <span className="text-xs font-bold uppercase tracking-wider">Book Private Consultation</span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      required
                      placeholder="Your Full Name"
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      className="bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-800 focus:outline-[#0ea5e9] w-full"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="Phone or Email"
                      value={userPhone}
                      onChange={(e) => setUserPhone(e.target.value)}
                      className="bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-800 focus:outline-[#0ea5e9] w-full"
                    />
                  </div>

                  <div className="flex gap-2">
                    <input
                      type="date"
                      required
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-800 focus:outline-[#0ea5e9] flex-1"
                    />
                    <button
                      type="submit"
                      className="bg-[#0f2e51] hover:bg-[#0c243f] text-white rounded-lg px-4 py-2 text-xs font-bold transition-colors cursor-pointer"
                    >
                      Book Tour
                    </button>
                  </div>
                  <p className="text-[10px] text-slate-400 text-center flex items-center justify-center gap-1">
                    <ShieldCheck className="w-3 h-3 text-emerald-500" /> Vetted directly by Rent H&U Premium services.
                  </p>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-4 space-y-2"
                >
                  <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-1">
                    <Check className="w-5 h-5 font-bold" />
                  </div>
                  <h4 className="text-sm font-bold text-slate-800">Consultation Scheduled!</h4>
                  <p className="text-xs text-slate-500">
                    Thank you <strong>{userName}</strong>. Our premium representative will reach you at <strong>{userPhone}</strong> on {selectedDate} regarding your interest in {property.title}.
                  </p>
                  <button
                    type="button"
                    onClick={() => setScheduled(false)}
                    className="mt-2 text-[10px] font-bold text-sky-600 hover:underline cursor-pointer"
                  >
                    Schedule another
                  </button>
                </motion.div>
              )}
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
