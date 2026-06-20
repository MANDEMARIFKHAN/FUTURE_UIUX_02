import { ChevronLeft, Clock, IndianRupee, Star } from 'lucide-react';
import { Service } from '../types';

interface Props {
  service: Service;
  onBack: () => void;
  onNext: () => void;
}

export default function ServiceDetails({ service, onBack, onNext }: Props) {
  return (
    <div className="h-full bg-white flex flex-col relative">
      <div className="relative h-72 w-full">
        <button 
          onClick={onBack}
          className="absolute top-6 left-4 z-10 w-10 h-10 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center text-white p-0 m-0 cursor-pointer shadow-sm"
        >
          <ChevronLeft size={24} />
        </button>
        <img src={service.imageUrl} alt={service.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div className="absolute bottom-4 left-6 text-white">
          <span className="bg-primary px-3 py-1 rounded-full text-xs font-semibold mb-2 inline-block">Popular</span>
          <h2 className="text-3xl font-bold">{service.name}</h2>
        </div>
      </div>

      <div className="flex-1 p-6 relative bg-white -mt-4 rounded-t-3xl">
        <div className="flex gap-4 mb-6 pb-6 border-b border-gray-100">
          <div className="flex items-center gap-2 text-gray-700 bg-gray-50 px-4 py-2 rounded-xl">
            <Clock size={20} className="text-primary" />
            <span className="font-semibold">{service.durationMinutes} mins</span>
          </div>
          <div className="flex items-center gap-2 text-gray-700 bg-gray-50 px-4 py-2 rounded-xl">
            <IndianRupee size={20} className="text-primary" />
            <span className="font-semibold">₹{service.price}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-700 bg-gray-50 px-4 py-2 rounded-xl">
            <Star size={20} className="text-yellow-400 fill-current" />
            <span className="font-semibold">4.8</span>
          </div>
        </div>

        <h3 className="font-bold text-lg mb-3 text-gray-900">About Service</h3>
        <p className="text-gray-600 text-sm leading-relaxed mb-6">
          {service.description} Our professional stylists ensure you get the perfect look tailored just for you. We use premium salon products to guarantee long-lasting results.
        </p>

        <div className="mt-8">
           <h3 className="font-bold text-lg mb-3 text-gray-900">What's Included</h3>
           <ul className="text-sm text-gray-600 space-y-2 list-disc pl-4">
             <li>Consultation</li>
             <li>Premium products application</li>
             <li>Finishing touches</li>
           </ul>
        </div>
      </div>

      <div className="p-6 bg-white border-t border-gray-100">
        <button 
          onClick={onNext}
          className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all active:scale-95"
        >
          Book Now
        </button>
      </div>
    </div>
  );
}
