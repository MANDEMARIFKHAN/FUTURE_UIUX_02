import { motion } from 'motion/react';
import salonLogo from '../assets/images/salon_logo_1781941470355.jpg';
import salonBg from '../assets/images/salon_background_1781941452250.jpg';

interface Props {
  onNext: () => void;
}

export default function Splash({ onNext }: Props) {
  return (
    <div className="h-full w-full bg-black flex flex-col items-center justify-center p-6 text-white relative overflow-hidden">
      <img src={salonBg} className="absolute inset-0 w-full h-full object-cover opacity-60" alt="Background" />
      <div className="absolute inset-0 bg-black/40"></div>
      
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="flex flex-col items-center z-10 w-full"
      >
        <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center mb-8 shadow-2xl overflow-hidden border-4 border-white/10">
          <img src={salonLogo} alt="Style Studio Logo" className="w-full h-full object-cover" />
        </div>
        <h1 className="text-4xl font-bold mb-3 tracking-tight">Style Studio</h1>
        <p className="text-white/70 text-center mb-12 text-sm max-w-[250px]">
          Book Your Beauty Appointment in Seconds
        </p>

        <button 
          onClick={onNext}
          className="bg-white text-black px-8 py-4 rounded-full font-bold text-lg w-full max-w-[280px] shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] transition-all active:scale-95"
        >
          Get Started
        </button>
      </motion.div>
      
      {/* Decorative background elements */}
      <div className="absolute top-[-10%] right-[-20%] w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-[-10%] left-[-20%] w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
    </div>
  );
}
