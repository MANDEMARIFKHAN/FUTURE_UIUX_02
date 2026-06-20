import { useState } from 'react';
import { Booking } from '../types';
import { CalendarDays, Clock, MapPin, CheckCircle, Clock3 } from 'lucide-react';

interface Props {
  bookings: Booking[];
}

export default function Bookings({ bookings }: Props) {
  const [activeTab, setActiveTab] = useState<'upcoming' | 'completed' | 'cancelled'>('upcoming');

  const filteredBookings = bookings.filter(b => b.status === activeTab);

  return (
    <div className="h-full bg-slate-50 flex flex-col pb-24">
      <div className="bg-white px-6 py-5 border-b border-gray-100 sticky top-0 z-10 pt-8">
        <h2 className="text-2xl font-bold text-gray-900">My Bookings</h2>
      </div>

      <div className="p-6">
        <div className="flex bg-gray-100 p-1 rounded-xl mb-6">
          {(['upcoming', 'completed', 'cancelled'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2 text-sm font-semibold rounded-lg capitalize transition-colors ${
                activeTab === tab ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-4">
          {filteredBookings.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-gray-500">
               <CalendarDays size={48} className="text-gray-300 mb-4" />
               <p>No {activeTab} bookings found.</p>
            </div>
          ) : (
             filteredBookings.map((booking) => (
               <div key={booking.id} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                 <div className="flex justify-between items-start mb-4 pb-4 border-b border-gray-50">
                    <div>
                        <p className="text-xs font-semibold text-gray-500 mb-1">#{booking.id}</p>
                        <h4 className="font-bold text-gray-900">{booking.service.name}</h4>
                    </div>
                    {booking.status === 'upcoming' && (
                        <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                            <Clock3 size={12} /> Upcoming
                        </span>
                    )}
                    {booking.status === 'completed' && (
                        <span className="bg-success/10 text-success px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                            <CheckCircle size={12} /> Completed
                        </span>
                    )}
                 </div>

                 <div className="grid grid-cols-2 gap-y-3 gap-x-2 text-sm mb-4">
                     <div className="flex items-center text-gray-600">
                        <CalendarDays size={16} className="text-gray-400 mr-2" />
                        {new Date(booking.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric'})}
                     </div>
                     <div className="flex items-center text-gray-600">
                        <Clock size={16} className="text-gray-400 mr-2" />
                        {booking.time}
                     </div>
                     <div className="flex items-center text-gray-600 col-span-2">
                        <MapPin size={16} className="text-gray-400 mr-2" />
                        Near Apollo hospital, Kadiri
                     </div>
                 </div>

                 <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                    <div className="flex items-center gap-3">
                        <img src={booking.stylist.imageUrl} className="w-8 h-8 rounded-full object-cover" alt="" />
                        <div>
                            <p className="text-xs text-gray-500">Stylist</p>
                            <p className="text-sm font-semibold text-gray-900">{booking.stylist.name}</p>
                        </div>
                    </div>
                    {activeTab === 'upcoming' && (
                        <button className="text-primary text-sm font-semibold border border-primary/20 px-4 py-2 rounded-lg hover:bg-primary/5 transition-colors">
                            Reschedule
                        </button>
                    )}
                 </div>
               </div>
             ))
          )}
        </div>
      </div>
    </div>
  );
}
