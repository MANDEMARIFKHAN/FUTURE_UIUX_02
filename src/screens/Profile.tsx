import { useState } from 'react';
import { Settings, LogOut, ChevronRight, User, Heart, CreditCard, HelpCircle, MapPin, Phone, Mail, ChevronLeft } from 'lucide-react';
import { UserProfile } from '../types';

interface Props {
  user: UserProfile | null;
  onLogout: () => void;
}

export default function Profile({ user, onLogout }: Props) {
  const [currentView, setCurrentView] = useState<'main' | 'edit_profile' | 'favorites' | 'payment_methods'>('main');

  const menuItems = [
    { id: 'edit_profile' as const, icon: User, label: 'Edit Profile' },
    { id: 'favorites' as const, icon: Heart, label: 'Favorites' },
    { id: 'payment_methods' as const, icon: CreditCard, label: 'Payment Methods' },
    { id: 'settings' as const, icon: Settings, label: 'Settings' },
  ];

  if (currentView === 'edit_profile') {
    return (
      <div className="h-full bg-surface flex flex-col pb-24 overflow-y-auto">
        <div className="bg-white px-6 py-5 border-b border-gray-100 flex items-center gap-4 sticky top-0 z-10 pt-8">
          <button onClick={() => setCurrentView('main')} className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-50 text-gray-900 border border-gray-100">
            <ChevronLeft size={20} />
          </button>
          <h2 className="text-xl font-bold text-gray-900">Edit Profile</h2>
        </div>
        <div className="p-6 space-y-4">
           <div className="bg-white p-5 rounded-2xl border border-gray-100 space-y-4 shadow-sm">
              <div>
                 <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-2">Full Name</label>
                 <input type="text" defaultValue={user?.name} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-medium text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all" />
              </div>
              <div>
                 <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-2">Phone Number</label>
                 <input type="tel" defaultValue={user?.phone} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-medium text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all" />
              </div>
              <div>
                 <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-2">Email Address</label>
                 <input type="email" defaultValue={user?.email} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-medium text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all" />
              </div>
              <button 
                onClick={() => setCurrentView('main')}
                className="w-full bg-primary text-white py-4 rounded-xl font-bold mt-4 shadow-sm hover:shadow-md transition-shadow active:scale-95"
              >
                Save Changes
              </button>
           </div>
        </div>
      </div>
    );
  }

  if (currentView === 'favorites') {
    return (
      <div className="h-full bg-surface flex flex-col pb-24 overflow-y-auto">
        <div className="bg-white px-6 py-5 border-b border-gray-100 flex items-center gap-4 sticky top-0 z-10 pt-8">
          <button onClick={() => setCurrentView('main')} className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-50 text-gray-900 border border-gray-100">
            <ChevronLeft size={20} />
          </button>
          <h2 className="text-xl font-bold text-gray-900">Favorites</h2>
        </div>
        <div className="p-6 flex-1 flex flex-col items-center justify-center text-center mt-20">
            <div className="w-24 h-24 bg-red-50 text-red-300 rounded-full flex items-center justify-center mx-auto mb-5 shadow-sm border border-red-100">
               <Heart size={40} className="stroke-2" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">No favorites chosen</h3>
            <p className="text-sm text-gray-500 max-w-[200px] mx-auto leading-relaxed">You haven't saved any services or stylists to your favorites yet.</p>
        </div>
      </div>
    );
  }

  if (currentView === 'payment_methods') {
    return (
      <div className="h-full bg-surface flex flex-col pb-24 overflow-y-auto">
        <div className="bg-white px-6 py-5 border-b border-gray-100 flex items-center gap-4 sticky top-0 z-10 pt-8">
          <button onClick={() => setCurrentView('main')} className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-50 text-gray-900 border border-gray-100">
            <ChevronLeft size={20} />
          </button>
          <h2 className="text-xl font-bold text-gray-900">Payment Methods</h2>
        </div>
        <div className="p-6 space-y-4">
           <div className="bg-white rounded-2xl border border-gray-100 p-4 flex items-center gap-4 shadow-sm">
               <div className="w-14 h-10 bg-gray-50 flex items-center justify-center rounded-lg border border-gray-200">
                   <CreditCard className="text-gray-600" size={24} />
               </div>
               <div className="flex-1">
                   <h4 className="font-bold text-gray-900 text-sm">•••• •••• •••• 4242</h4>
                   <p className="text-xs text-gray-500 mt-0.5">Expires 12/28</p>
               </div>
           </div>
           <div className="bg-white rounded-2xl border border-gray-100 p-4 flex items-center gap-4 shadow-sm">
               <div className="w-14 h-10 bg-gray-50 flex items-center justify-center rounded-lg border border-gray-200 text-sm font-bold text-blue-800 tracking-tighter">
                   UPI
               </div>
               <div className="flex-1">
                   <h4 className="font-bold text-gray-900 text-sm">Google Pay</h4>
                   <p className="text-xs text-gray-500 mt-0.5">khana388846@okhdfcbank</p>
               </div>
           </div>
           
           <button className="w-full border-2 border-dashed border-gray-200 bg-white/50 text-gray-600 rounded-2xl py-6 flex flex-col items-center justify-center gap-3 font-medium hover:bg-gray-50 mt-6 transition-colors">
              <span className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center text-lg font-bold">
                 +
              </span>
              Add new payment method
           </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full bg-surface flex flex-col pb-24 overflow-y-auto">
      <div className="bg-white px-6 py-5 border-b border-gray-100 flex justify-between items-center sticky top-0 z-10 pt-8">
        <h2 className="text-2xl font-bold text-gray-900">Profile</h2>
      </div>

      <div className="p-6">
        <div className="flex items-center gap-4 mb-6 bg-white p-4 rounded-3xl shadow-sm border border-gray-100">
          <div className="w-16 h-16 bg-primary text-white rounded-2xl overflow-hidden shadow-md shadow-primary/20 flex items-center justify-center text-2xl font-bold">
            {user?.name ? user.name.charAt(0).toUpperCase() : 'G'}
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-0.5">{user?.name || 'Guest User'}</h3>
            <p className="text-xs text-gray-500 font-medium">{user?.phone || '+1 555-000-0000'}</p>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden mb-6">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <button 
                key={item.label}
                onClick={() => {
                  if (item.id === 'edit_profile' || item.id === 'favorites' || item.id === 'payment_methods') {
                    setCurrentView(item.id);
                  }
                }}
                className={`w-full flex items-center justify-between p-4 bg-white hover:bg-gray-50 transition-colors ${index !== menuItems.length - 1 ? 'border-b border-gray-50' : ''}`}
              >
                <div className="flex items-center gap-3 text-gray-700">
                  <div className="w-10 h-10 rounded-xl bg-surface flex items-center justify-center text-primary">
                      <Icon size={20} />
                  </div>
                  <span className="font-bold text-sm text-gray-900">{item.label}</span>
                </div>
                <ChevronRight size={18} className="text-gray-300" />
              </button>
            );
          })}
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-5 mb-6">
           <h3 className="font-bold text-gray-900 mb-4 text-sm px-1 flex items-center gap-2">
             <HelpCircle size={16} className="text-primary" />
             Contact Support
           </h3>
           <div className="space-y-5 px-1 bg-surface p-4 rounded-2xl border border-secondary/30">
               <div className="flex items-start gap-4 text-sm">
                   <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-primary shadow-sm border border-gray-100 flex-shrink-0">
                     <MapPin size={16} />
                   </div>
                   <div>
                       <p className="font-bold text-gray-900 mb-0.5">Style Studio</p>
                       <p className="text-gray-500 text-xs font-medium">Near Apollo hospital, Kadiri</p>
                   </div>
               </div>
               <div className="flex items-center gap-4 text-sm">
                   <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-primary shadow-sm border border-gray-100 flex-shrink-0">
                     <Phone size={16} />
                   </div>
                   <p className="font-bold text-gray-900 text-xs">9908869621</p>
               </div>
               <div className="flex items-center gap-4 text-sm">
                   <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-primary shadow-sm border border-gray-100 flex-shrink-0">
                     <Mail size={16} />
                   </div>
                   <p className="font-bold text-gray-900 text-xs">khana388846@gmail.com</p>
               </div>
           </div>
        </div>

        <button 
          onClick={onLogout}
          className="w-full bg-white text-primary py-4 rounded-2xl font-bold text-base shadow-sm border border-gray-100 hover:bg-surface transition-colors flex items-center justify-center gap-2 active:scale-95 transition-transform"
        >
          <LogOut size={20} />
          Log Out
        </button>
      </div>
    </div>
  );
}
