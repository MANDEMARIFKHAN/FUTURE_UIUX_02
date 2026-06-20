import { CheckCircle2, CalendarDays, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface Props {
  onViewAppointments: () => void;
  onHome: () => void;
}

export default function Confirmation({ onViewAppointments, onHome }: Props) {
  return (
    <div className="h-full bg-white flex flex-col p-6 items-center justify-center relative overflow-hidden">
        {/* Confetti or decorative background could go here */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-success/5 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10"></div>
        
        <motion.div 
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className="w-32 h-32 bg-success/10 rounded-full flex items-center justify-center mb-8"
        >
            <div className="w-24 h-24 bg-success rounded-full flex items-center justify-center shadow-lg shadow-success/30">
                <CheckCircle2 size={48} className="text-white" />
            </div>
        </motion.div>

        <h1 className="text-3xl font-bold text-gray-900 mb-2 text-center">Booking Confirmed!</h1>
        <p className="text-gray-500 text-center mb-8 px-4">
            Your appointment has been successfully scheduled. You will receive a confirmation email shortly.
        </p>

        <div className="w-full max-w-xs space-y-4">
            <button 
                className="w-full bg-gray-50 text-gray-900 py-4 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-gray-100 transition-colors border border-gray-100"
            >
                <CalendarDays size={20} className="text-primary" />
                Add to Calendar
            </button>
            <button 
                onClick={onViewAppointments}
                className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all active:scale-95 flex items-center justify-center gap-2"
            >
                View Appointments
                <ArrowRight size={20} />
            </button>
            <button 
                onClick={onHome}
                className="w-full text-gray-500 py-4 rounded-xl font-semibold text-sm hover:text-gray-900 transition-colors mt-4"
            >
                Back to Home
            </button>
        </div>
    </div>
  );
}
