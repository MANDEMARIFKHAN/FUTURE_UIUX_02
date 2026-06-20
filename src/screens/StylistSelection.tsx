import { ChevronLeft, Star, ChevronRight } from 'lucide-react';
import { STYLISTS } from '../data';
import { Stylist } from '../types';

interface Props {
  onBack: () => void;
  onSelect: (stylist: Stylist) => void;
}

export default function StylistSelection({ onBack, onSelect }: Props) {
  return (
    <div className="h-full bg-slate-50 flex flex-col">
      <div className="bg-white px-4 py-5 flex items-center border-b border-gray-100 sticky top-0 z-10 pt-8">
        <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-gray-50 text-gray-900">
          <ChevronLeft size={24} />
        </button>
        <h2 className="text-lg font-bold ml-2">Choose Stylist</h2>
      </div>

      <div className="p-6">
        <div className="flex flex-col gap-4">
          <div 
             onClick={() => onSelect(STYLISTS[0])} // For "Any Available" we can just pick the first or create a dummy
             className="bg-white rounded-2xl p-4 flex items-center shadow-sm border border-gray-100 cursor-pointer hover:border-secondary active:scale-[0.98] transition-all"
          >
             <div className="w-14 h-14 rounded-full bg-surface flex items-center justify-center border-2 border-dashed border-primary text-primary">
                 <Star size={24} />
             </div>
             <div className="ml-4 flex-1">
                 <h3 className="font-bold text-gray-900 mb-0.5">Any Available</h3>
                 <p className="text-sm text-gray-500">Maximum availability</p>
             </div>
             <ChevronRight size={20} className="text-gray-400" />
          </div>

          <h3 className="font-bold text-gray-900 mt-4 mb-2">Our Professionals</h3>

          {STYLISTS.map((stylist) => (
            <div 
              key={stylist.id} 
              onClick={() => onSelect(stylist)}
              className="bg-white rounded-2xl p-4 flex gap-4 shadow-sm border border-gray-100 hover:border-secondary items-center cursor-pointer active:scale-[0.98] transition-all"
            >
              <div className="w-16 h-16 rounded-full shadow-sm flex-shrink-0 border-2 border-primary p-0.5">
                <img src={stylist.imageUrl} alt={stylist.name} className="w-full h-full object-cover rounded-full" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900">{stylist.name}</h4>
                <p className="text-xs text-primary font-medium mb-1">{stylist.role}</p>
                <div className="flex items-center gap-3 mt-1">
                  <div className="flex items-center text-xs text-gray-600">
                    <Star size={12} className="text-yellow-400 fill-current mr-1" />
                    <span className="font-semibold mr-1">{stylist.rating}</span> ({stylist.reviewsCount})
                  </div>
                  <div className="text-xs text-gray-500">• {stylist.experienceYears}y exp</div>
                </div>
              </div>
              <ChevronRight size={20} className="text-gray-400" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
