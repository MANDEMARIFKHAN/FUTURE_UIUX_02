import { ChevronLeft, MapPin, Scissors, CalendarDays, Clock, User, Smartphone, Mail, Wallet, CreditCard } from 'lucide-react';
import { Service, Stylist, UserProfile } from '../types';
import { useState } from 'react';

interface Props {
  user: UserProfile;
  service: Service;
  stylist: Stylist;
  date: string;
  time: string;
  onBack: () => void;
  onConfirm: () => void;
}

export default function BookingSummary({ user, service, stylist, date, time, onBack, onConfirm }: Props) {
  const [bookingName, setBookingName] = useState(user?.name || '');
  const [bookingPhone, setBookingPhone] = useState('');
  const [bookingEmail, setBookingEmail] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'online'>('cash');

  // Simple format for the date
  const displayDate = new Date(date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  const tax = service.price * 0.1;
  const total = service.price + tax;

  return (
    <div className="h-full bg-slate-50 flex flex-col">
      <div className="bg-white px-4 py-5 flex items-center border-b border-gray-100 sticky top-0 z-10 pt-8">
        <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-gray-50 text-gray-900">
          <ChevronLeft size={24} />
        </button>
        <h2 className="text-lg font-bold ml-2">Booking Summary</h2>
      </div>

      <div className="flex-1 overflow-y-auto w-full custom-scrollbar p-6">
        {/* Salon Details */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-6">
           <div className="flex items-center gap-4 border-b border-gray-100 pb-4 mb-4">
               <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                   <Scissors size={24} />
               </div>
               <div>
                   <h3 className="font-bold text-gray-900 text-lg">Style Studio</h3>
                   <div className="flex items-center text-sm text-gray-500 mt-1">
                       <MapPin size={14} className="mr-1" />
                       Near Apollo hospital, Kadiri
                   </div>
               </div>
           </div>

           <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2">
                 <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-500">
                     <CalendarDays size={16} />
                 </div>
                 <div>
                     <p className="text-[10px] text-gray-400 font-semibold uppercase">Date</p>
                     <p className="font-semibold text-sm text-gray-900">{displayDate}</p>
                 </div>
              </div>
              <div className="flex items-center gap-2">
                 <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-500">
                     <Clock size={16} />
                 </div>
                 <div>
                     <p className="text-[10px] text-gray-400 font-semibold uppercase">Time</p>
                     <p className="font-semibold text-sm text-gray-900">{time}</p>
                 </div>
              </div>
           </div>
        </div>

        {/* Selected Items */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-6 space-y-4">
            <div className="flex items-center justify-between">
               <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-100">
                     <img src={service.imageUrl} className="w-full h-full object-cover" alt="Service" />
                  </div>
                  <div>
                      <h4 className="font-semibold text-gray-900 text-sm">{service.name}</h4>
                      <p className="text-xs text-gray-500">{service.durationMinutes} mins</p>
                  </div>
               </div>
               <span className="font-bold text-gray-900">₹{service.price}</span>
            </div>
            
            <div className="flex items-center justify-between pt-2 border-t border-gray-50">
               <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-100">
                     <img src={stylist.imageUrl} className="w-full h-full object-cover" alt="Stylist" />
                  </div>
                  <div>
                      <h4 className="font-semibold text-gray-900 text-sm">{stylist.name}</h4>
                      <p className="text-xs text-gray-500">{stylist.role}</p>
                  </div>
               </div>
            </div>
        </div>

        {/* User Details */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-6">
           <h3 className="font-bold text-gray-900 mb-4 px-1">Your Details</h3>
           <div className="space-y-4">
               <div>
                 <div className="relative">
                   <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                     <User size={16} className="text-gray-400" />
                   </div>
                   <input
                     type="text"
                     value={bookingName}
                     onChange={(e) => setBookingName(e.target.value)}
                     className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl focus:ring-primary focus:border-primary transition-colors bg-gray-50 text-sm"
                     placeholder="Your Name"
                     required
                   />
                 </div>
               </div>
               <div>
                 <div className="relative">
                   <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                     <Smartphone size={16} className="text-gray-400" />
                   </div>
                   <input
                     type="tel"
                     value={bookingPhone}
                     onChange={(e) => setBookingPhone(e.target.value)}
                     className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl focus:ring-primary focus:border-primary transition-colors bg-gray-50 text-sm"
                     placeholder="Mobile Number"
                     required
                   />
                 </div>
               </div>
               <div>
                 <div className="relative">
                   <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                     <Mail size={16} className="text-gray-400" />
                   </div>
                   <input
                     type="email"
                     value={bookingEmail}
                     onChange={(e) => setBookingEmail(e.target.value)}
                     className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl focus:ring-primary focus:border-primary transition-colors bg-gray-50 text-sm"
                     placeholder="Email Address"
                     required
                   />
                 </div>
               </div>
           </div>
        </div>

        {/* Order Summary */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-6">
           <h3 className="font-bold text-gray-900 mb-4 px-1">Order Summary</h3>
           <div className="space-y-3 px-1">
               <div className="flex justify-between text-sm">
                   <span className="text-gray-500">Subtotal</span>
                   <span className="font-medium text-gray-900">₹{service.price.toFixed(2)}</span>
               </div>
               <div className="flex justify-between text-sm">
                   <span className="text-gray-500">Taxes & Fees</span>
                   <span className="font-medium text-gray-900">₹{tax.toFixed(2)}</span>
               </div>
               <div className="pt-3 border-t border-gray-100 flex justify-between">
                   <span className="font-bold text-gray-900">Total</span>
                   <span className="font-bold text-primary text-xl">₹{total.toFixed(2)}</span>
               </div>
           </div>
        </div>

        {/* Payment Method */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-6">
           <h3 className="font-bold text-gray-900 mb-4 px-1">Payment Method</h3>
           <div className="grid grid-cols-2 gap-3 px-1">
               <button
                 onClick={() => setPaymentMethod('cash')}
                 className={`flex flex-col items-center justify-center p-4 rounded-xl border transition-all ${
                   paymentMethod === 'cash' 
                     ? 'border-primary bg-primary/10 text-primary shadow-sm' 
                     : 'border-gray-200 bg-gray-50 text-gray-500 hover:border-primary/50'
                 }`}
               >
                 <Wallet size={24} className={`mb-2 ${paymentMethod === 'cash' ? 'text-primary' : 'text-gray-400'}`} />
                 <span className="text-sm font-bold text-gray-900">Pay at Salon</span>
                 <span className={`text-[10px] ${paymentMethod === 'cash' ? 'text-primary/80' : 'text-gray-400'}`}>Cash / UPI</span>
               </button>
               <button
                 onClick={() => setPaymentMethod('online')}
                 className={`flex flex-col items-center justify-center p-4 rounded-xl border transition-all ${
                   paymentMethod === 'online' 
                     ? 'border-primary bg-primary/10 text-primary shadow-sm' 
                     : 'border-gray-200 bg-gray-50 text-gray-500 hover:border-primary/50'
                 }`}
               >
                 <CreditCard size={24} className={`mb-2 ${paymentMethod === 'online' ? 'text-primary' : 'text-gray-400'}`} />
                 <span className="text-sm font-bold text-gray-900">Pay Online</span>
                 <span className={`text-[10px] ${paymentMethod === 'online' ? 'text-primary/80' : 'text-gray-400'}`}>Card / Netbanking</span>
               </button>
           </div>
        </div>

      </div>

      <div className="p-6 bg-white border-t border-gray-100 shadow-[0_-4px_10px_rgba(0,0,0,0.03)] z-20">
        <button 
          onClick={onConfirm}
          disabled={!bookingName || !bookingPhone || !bookingEmail}
          className="w-full bg-primary disabled:bg-gray-300 disabled:shadow-none text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all active:scale-95"
        >
          Confirm Appointment
        </button>
      </div>
    </div>
  );
}
