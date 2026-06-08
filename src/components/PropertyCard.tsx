import { Bed, Bath, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Property } from '../types';

interface PropertyCardProps {
  property: Property;
  onSelect: (prop: Property) => void;
  key?: any;
}

// Custom currency formatter to match image design exactly: e.g. € 910.000,00
export function formatCurrency(value: number): string {
  const formatted = new Intl.NumberFormat('de-DE', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
  return `€ ${formatted}`;
}

export default function PropertyCard({ property, onSelect }: PropertyCardProps) {
  return (
    <motion.div
      id={`property-card-${property.id}`}
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      onClick={() => onSelect(property)}
      className="bg-white rounded-[2rem] p-4 shadow-md hover:shadow-2xl border border-slate-100/60 flex flex-col justify-between transition-shadow duration-300 group cursor-pointer"
    >
      {/* Visual Asset Container with asymmetric rounded corners */}
      <div className="relative aspect-4/3 overflow-hidden rounded-tl-[2.2rem] rounded-br-[2.2rem] rounded-tr-[0.6rem] rounded-bl-[0.6rem] bg-slate-50 border border-slate-100/50">
        <img
          src={property.image}
          alt={property.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover select-none transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {/* Semi-transparent Quick View Overlay */}
        <div className="absolute inset-0 bg-[#0f2e51]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <span className="bg-white text-slate-900 font-semibold px-4 py-2 rounded-full text-xs shadow-lg flex items-center gap-1">
            Quick View <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>

      {/* Property Information Segment */}
      <div className="mt-4 flex flex-col gap-2.5">
        {/* Location Address & Bed/Bath Indices */}
        <div className="flex items-center justify-between text-slate-400 text-[11px] font-semibold tracking-wide">
          <span className="truncate max-w-[170px]" title={property.location}>
            {property.location}
          </span>
          <div className="flex items-center gap-2 flex-shrink-0">
            <span className="flex items-center gap-0.5">
              <Bed className="w-3.5 h-3.5 text-slate-400" />
              <span>{property.beds}</span>
            </span>
            <span className="flex items-center gap-0.5">
              <Bath className="w-3.5 h-3.5 text-slate-400" />
              <span>{property.baths}</span>
            </span>
          </div>
        </div>

        {/* Title and Pricing */}
        <div className="flex flex-col gap-1.5">
          <h3 className="text-slate-900 font-extrabold text-[16px] tracking-tight group-hover:text-sky-600 transition-colors">
            {property.title}
          </h3>
          <div className="text-slate-900 font-extrabold text-[15px] tracking-tight">
            {formatCurrency(property.price)}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
