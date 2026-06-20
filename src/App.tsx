import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { FlowState, Tab, Service, Stylist, Booking, UserProfile } from './types';
import { INITIAL_BOOKINGS } from './data';
import Splash from './screens/Splash';
import Login from './screens/Login';
import Home from './screens/Home';
import ServiceDetails from './screens/ServiceDetails';
import StylistSelection from './screens/StylistSelection';
import DateTimeSelection from './screens/DateTimeSelection';
import BookingSummary from './screens/BookingSummary';
import Confirmation from './screens/Confirmation';
import Bookings from './screens/Bookings';
import Profile from './screens/Profile';
import BottomNav from './components/BottomNav';

import salonBg from './assets/images/salon_background_1781941452250.jpg';

export default function App() {
  const [flowState, setFlowState] = useState<FlowState>('splash');
  const [currentTab, setCurrentTab] = useState<Tab>('home');
  const [user, setUser] = useState<UserProfile | null>(null);
  
  // Booking state memory
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedStylist, setSelectedStylist] = useState<Stylist | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  
  // Global bookings data
  const [bookings, setBookings] = useState<Booking[]>(INITIAL_BOOKINGS);

  const resetBookingFlow = () => {
    setSelectedService(null);
    setSelectedStylist(null);
    setSelectedDate('');
    setSelectedTime('');
  };

  const handleConfirmBooking = () => {
    if (selectedService && selectedStylist && selectedDate && selectedTime) {
      const newBooking: Booking = {
        id: `BK${Math.floor(Math.random() * 900000) + 100000}`,
        service: selectedService,
        stylist: selectedStylist,
        date: selectedDate,
        time: selectedTime,
        status: 'upcoming'
      };
      setBookings([newBooking, ...bookings]);
      setFlowState('confirmation');
    }
  };

  // Helper to change main tabs
  const handleTabChange = (tab: Tab) => {
    setCurrentTab(tab);
    setFlowState('main');
  };

  const renderContent = () => {
    switch (flowState) {
      case 'splash':
        return <Splash onNext={() => setFlowState('login')} />;
      case 'login':
        return <Login onLogin={(u) => { setUser(u); setFlowState('main'); }} />;
      case 'main':
        if (currentTab === 'home') {
          return <Home user={user} onSelectService={(s) => { setSelectedService(s); setFlowState('service_details'); }} />;
        }
        if (currentTab === 'bookings') {
          return <Bookings bookings={bookings} />;
        }
        if (currentTab === 'notifications') {
          return <div className="p-6 flex items-center justify-center h-full text-gray-500">No new notifications</div>;
        }
        if (currentTab === 'profile') {
          return <Profile user={user} onLogout={() => { setUser(null); setFlowState('login'); }} />;
        }
        break;
      case 'service_details':
        if (!selectedService) return null;
        return <ServiceDetails service={selectedService} onBack={() => setFlowState('main')} onNext={() => setFlowState('stylist_selection')} />;
      case 'stylist_selection':
        return <StylistSelection 
          onBack={() => setFlowState('service_details')} 
          onSelect={(s) => { setSelectedStylist(s); setFlowState('datetime_selection'); }} 
        />;
      case 'datetime_selection':
        return <DateTimeSelection 
          onBack={() => setFlowState('stylist_selection')}
          onNext={(date, time) => { setSelectedDate(date); setSelectedTime(time); setFlowState('booking_summary'); }}
          selectedDate={selectedDate}
          selectedTime={selectedTime}
        />;
      case 'booking_summary':
         if (!selectedService || !selectedStylist || !selectedDate || !selectedTime || !user) return null;
         return <BookingSummary 
           user={user}
           service={selectedService}
           stylist={selectedStylist}
           date={selectedDate}
           time={selectedTime}
           onBack={() => setFlowState('datetime_selection')}
           onConfirm={handleConfirmBooking}
         />;
      case 'confirmation':
         return <Confirmation 
           onViewAppointments={() => { setFlowState('main'); setCurrentTab('bookings'); resetBookingFlow(); }}
           onHome={() => { setFlowState('main'); setCurrentTab('home'); resetBookingFlow(); }}
         />;
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-slate-900 font-sans text-text-main relative overflow-hidden">
      {/* Background Image */}
      <img src={salonBg} className="absolute inset-0 w-full h-full object-cover opacity-30 pointer-events-none" alt="background"/>
      
      <div className="w-full h-full sm:max-w-md bg-white relative flex flex-col sm:border-x border-gray-100 overflow-hidden sm:shadow-2xl z-10">
        
        {/* Dynamic Screen Content */}
        <div className="flex-1 overflow-y-auto w-full relative custom-scrollbar bg-white">
          <AnimatePresence mode="wait">
            <motion.div
              key={flowState + currentTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="min-h-full"
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Navigation */}
        {flowState === 'main' && (
          <BottomNav currentTab={currentTab} onChangeTab={handleTabChange} />
        )}
      </div>
    </div>
  );
}
