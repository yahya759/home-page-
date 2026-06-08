import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { FilterState } from '../types';

interface SearchFilterProps {
  onFilterChange: (filters: FilterState) => void;
  onSearchSubmit: () => void;
}

export default function SearchFilter({ onFilterChange, onSearchSubmit }: SearchFilterProps) {
  const [city, setCity] = useState('123Street');
  const [type, setType] = useState('Villa');
  const [price, setPrice] = useState('€ 950.000,00');

  const [cityOpen, setCityOpen] = useState(false);
  const [typeOpen, setTypeOpen] = useState(false);
  const [priceOpen, setPriceOpen] = useState(false);

  const cityRef = useRef<HTMLDivElement>(null);
  const typeRef = useRef<HTMLDivElement>(null);
  const priceRef = useRef<HTMLDivElement>(null);

  const cities = ['123Street', 'Anytown', 'New York', 'Los Angeles'];
  const types = ['Villa', 'House', 'Cottage', 'Apartment'];
  const prices = [
    { label: '€ 550.000,00', value: '550000' },
    { label: '€ 750.000,00', value: '750000' },
    { label: '€ 950.000,00', value: '950000' },
    { label: '€ 1.250.000,00', value: '1250000' }
  ];

  // Notify parent component about updates on choice selection
  const handleSelectCity = (selected: string) => {
    setCity(selected);
    setCityOpen(false);
    onFilterChange({ city: selected, type, priceRange: price });
  };

  const handleSelectType = (selected: string) => {
    setType(selected);
    setTypeOpen(false);
    onFilterChange({ city, type: selected, priceRange: price });
  };

  const handleSelectPrice = (selectedLabel: string) => {
    setPrice(selectedLabel);
    setPriceOpen(false);
    onFilterChange({ city, type, priceRange: selectedLabel });
  };

  // Close dropdowns if clicked outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (cityRef.current && !cityRef.current.contains(event.target as Node)) {
        setCityOpen(false);
      }
      if (typeRef.current && !typeRef.current.contains(event.target as Node)) {
        setTypeOpen(false);
      }
      if (priceRef.current && !priceRef.current.contains(event.target as Node)) {
        setPriceOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div 
      id="search-filter-widget" 
      className="relative z-20 -mt-10 mx-auto max-w-4xl w-full px-4"
    >
      <div className="bg-white rounded-[2rem] shadow-xl border border-slate-100/80 p-4 md:p-5 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        
        {/* Filter Item 1: City Street */}
        <div 
          id="filter-col-city" 
          ref={cityRef} 
          className="relative flex-1 px-4 py-2 cursor-pointer border-b md:border-b-0 md:border-r border-slate-100 select-none group"
          onClick={() => {
            setCityOpen(!cityOpen);
            setTypeOpen(false);
            setPriceOpen(false);
          }}
        >
          <div className="flex items-center justify-between text-slate-400 group-hover:text-sky-600 transition-colors">
            <span className="text-xs font-semibold uppercase tracking-wider">City Street</span>
            <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${cityOpen ? 'rotate-180 text-sky-500' : ''}`} />
          </div>
          <div className="text-slate-800 font-extrabold text-[15px] mt-1 tracking-tight">
            {city}
          </div>

          <AnimatePresence>
            {cityOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute left-0 right-0 mt-3 bg-white border border-slate-100 rounded-2xl shadow-xl overflow-hidden py-1 z-30"
                onClick={(e) => e.stopPropagation()}
              >
                {cities.map((item) => (
                  <div
                    key={item}
                    onClick={() => handleSelectCity(item)}
                    className={`px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                      city === item ? 'bg-sky-50 text-sky-600' : 'hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    {item}
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Filter Item 2: Typology Of Rent */}
        <div 
          id="filter-col-typology" 
          ref={typeRef} 
          className="relative flex-1 px-4 py-2 cursor-pointer border-b md:border-b-0 md:border-r border-slate-100 select-none group"
          onClick={() => {
            setTypeOpen(!typeOpen);
            setCityOpen(false);
            setPriceOpen(false);
          }}
        >
          <div className="flex items-center justify-between text-slate-400 group-hover:text-sky-600 transition-colors">
            <span className="text-xs font-semibold uppercase tracking-wider">Tipology of rent</span>
            <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${typeOpen ? 'rotate-180 text-sky-500' : ''}`} />
          </div>
          <div className="text-slate-800 font-extrabold text-[15px] mt-1 tracking-tight">
            {type}
          </div>

          <AnimatePresence>
            {typeOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute left-0 right-0 mt-3 bg-white border border-slate-100 rounded-2xl shadow-xl overflow-hidden py-1 z-30"
                onClick={(e) => e.stopPropagation()}
              >
                {types.map((item) => (
                  <div
                    key={item}
                    onClick={() => handleSelectType(item)}
                    className={`px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                      type === item ? 'bg-sky-50 text-sky-600' : 'hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    {item}
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Filter Item 3: Price */}
        <div 
          id="filter-col-price" 
          ref={priceRef} 
          className="relative flex-1 px-4 py-2 cursor-pointer border-b md:border-b-0 select-none group"
          onClick={() => {
            setPriceOpen(!priceOpen);
            setCityOpen(false);
            setTypeOpen(false);
          }}
        >
          <div className="flex items-center justify-between text-slate-400 group-hover:text-sky-600 transition-colors">
            <span className="text-xs font-semibold uppercase tracking-wider">Price</span>
            <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${priceOpen ? 'rotate-180 text-sky-500' : ''}`} />
          </div>
          <div className="text-slate-800 font-extrabold text-[15px] mt-1 tracking-tight">
            {price}
          </div>

          <AnimatePresence>
            {priceOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute left-0 right-0 mt-3 bg-white border border-slate-100 rounded-2xl shadow-xl overflow-hidden py-1 z-30"
                onClick={(e) => e.stopPropagation()}
              >
                {prices.map((item) => (
                  <div
                    key={item.label}
                    onClick={() => handleSelectPrice(item.label)}
                    className={`px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                      price === item.label ? 'bg-sky-50 text-sky-600' : 'hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    {item.label}
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Search Blue Pill Button as featured in the image */}
        <motion.button
          id="filter-search-submit-btn"
          onClick={onSearchSubmit}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="bg-[#0f2e51] hover:bg-[#081e36] text-white px-8 py-4 rounded-2xl md:rounded-full font-bold flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-sky-950/20 transition-all duration-300 min-w-[140px]"
        >
          <Search className="w-4 h-4" />
          <span>Search</span>
        </motion.button>

      </div>
    </div>
  );
}
