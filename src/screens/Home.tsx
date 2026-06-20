import { Search, MapPin, ChevronRight, Scissors, Sparkles, UserCircle, Sun } from 'lucide-react';
import { CATEGORIES, SERVICES } from '../data';
import { Service, ServiceCategory, UserProfile } from '../types';

interface Props {
  user: UserProfile | null;
  onSelectService: (service: Service) => void;
}

const iconMap: Record<string, React.ReactNode> = {
  Scissors: <Scissors size={24} />,
  Sparkles: <Sparkles size={24} />,
  FaceSmile: <Sun size={24} />, // Using Sun as substitute for FaceSmile
  UserCircle: <UserCircle size={24} />,
  Sun: <Sun size={24} />,
};

export default function Home({ user, onSelectService }: Props) {
  return (
    <div className="pb-24">
      {/* Header Profile */}
      <div className="bg-primary text-white p-6 rounded-b-3xl shadow-md pt-8">
        <div className="flex justify-between items-center mb-6">
          <div>
            <p className="text-secondary text-sm font-medium mb-1">Good Morning,</p>
            <h2 className="text-2xl font-bold">{user?.name || 'Guest User'}</h2>
          </div>
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm overflow-hidden text-lg font-bold">
             {user?.name ? user.name.charAt(0).toUpperCase() : 'G'}
          </div>
        </div>

        <div className="flex items-center text-sm text-white/90 mb-6 bg-black/10 w-max px-3 py-1.5 rounded-full">
          <MapPin size={16} className="mr-1 flex-shrink-0" />
          <span className="truncate max-w-[200px]">Near Apollo hospital, Kadiri</span>
        </div>

        {/* Search */}
        <div className="relative mt-2">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search size={20} className="text-gray-400" />
          </div>
          <input
            type="text"
            className="w-full pl-12 pr-4 py-3.5 bg-white rounded-2xl text-gray-900 shadow-sm focus:outline-none focus:ring-2 focus:ring-secondary/50 placeholder-gray-400"
            placeholder="Search services, stylists..."
          />
        </div>
      </div>

      <div className="p-6">
        {/* Categories */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-gray-900">Categories</h3>
            <button className="text-primary text-sm font-medium">See All</button>
          </div>
          <div className="grid grid-cols-4 gap-2 mb-6">
            {CATEGORIES.slice(0, 4).map((cat) => (
              <div key={cat.id} className="flex flex-col items-center gap-1">
                <div className="w-12 h-12 rounded-xl bg-surface text-primary flex items-center justify-center">
                  {iconMap[cat.icon]}
                </div>
                <span className="text-[10px] font-medium text-gray-700">{cat.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Featured Services */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-gray-900">Featured Services</h3>
          </div>
          <div className="flex flex-col gap-3">
            {SERVICES.map((service, index) => (
              <div 
                key={service.id} 
                onClick={() => onSelectService(service)}
                className={`rounded-2xl p-3 flex gap-4 shadow-sm border items-center active:scale-[0.98] transition-all cursor-pointer ${
                  index % 2 === 1 ? 'bg-surface border-secondary/50' : 'bg-white border-gray-100 hover:border-secondary'
                }`}
              >
                <div className="w-14 h-14 rounded-xl overflow-hidden shadow-sm flex-shrink-0 relative bg-gray-200">
                  <img src={service.imageUrl} alt={service.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-gray-900 text-sm mb-1">{service.name}</h4>
                  <p className="text-xs text-gray-500 whitespace-nowrap">{service.durationMinutes} mins • <span className="text-primary font-bold">₹{service.price}</span></p>
                </div>
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-primary mr-2 flex-shrink-0 shadow-sm border border-gray-100">
                  <ChevronRight size={18} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
