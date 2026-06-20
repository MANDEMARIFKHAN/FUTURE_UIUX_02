import { useState } from 'react';
import { motion } from 'motion/react';
import { Smartphone, User } from 'lucide-react';
import { UserProfile } from '../types';
import salonLogo from '../assets/images/salon_logo_1781941470355.jpg';
import salonBg from '../assets/images/salon_background_1781941452250.jpg';

interface Props {
  onLogin: (user: UserProfile) => void;
}

export default function Login({ onLogin }: Props) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length >= 8 && name.trim().length > 0) {
      onLogin({ name, phone, email: '' });
    }
  };

  return (
    <div className="h-full w-full bg-surface flex flex-col justify-center p-8 relative">
      <img src={salonBg} className="absolute inset-0 w-full h-full object-cover opacity-10" alt="Background" />
      
      <div className="mb-10 mt-12 z-10 w-full flex flex-col items-center text-center">
        <div className="w-24 h-24 rounded-full overflow-hidden mb-6 shadow-xl border-4 border-white">
           <img src={salonLogo} alt="Style Studio Logo" className="w-full h-full object-cover" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome</h2>
        <p className="text-gray-500 text-sm">Sign in to book your next appointment at Style Studio</p>
      </div>

      <motion.form 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        onSubmit={handleLogin}
        className="flex flex-col flex-1 z-10"
      >
        <div className="mb-5">
          <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <User size={20} className="text-gray-400" />
            </div>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="block w-full pl-12 pr-4 py-4 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-primary focus:border-primary transition-all bg-white shadow-sm font-medium"
              placeholder="Enter your name"
              required
            />
          </div>
        </div>

        <div className="mb-8">
          <label className="block text-sm font-bold text-gray-700 mb-2">Mobile Number</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Smartphone size={20} className="text-gray-400" />
            </div>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="block w-full pl-12 pr-4 py-4 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-primary focus:border-primary transition-all bg-white shadow-sm font-medium"
              placeholder="+1 (555) 000-0000"
              required
            />
          </div>
        </div>

        <div className="mt-auto pb-10">
            <button
              type="submit"
              className="w-full bg-primary text-white py-4 rounded-2xl font-bold text-lg shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 transition-all active:scale-95"
            >
              Login
            </button>
        </div>
      </motion.form>
    </div>
  );
}
