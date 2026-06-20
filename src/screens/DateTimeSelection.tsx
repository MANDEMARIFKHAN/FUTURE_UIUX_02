import { ChevronLeft } from 'lucide-react';
import { useState } from 'react';

interface Props {
  onBack: () => void;
  onNext: (date: string, time: string) => void;
  selectedDate: string;
  selectedTime: string;
}

export default function DateTimeSelection({ onBack, onNext, selectedDate, selectedTime }: Props) {
  const [date, setDate] = useState(selectedDate || '25'); // Hardcoded visual selection for demo
  const [time, setTime] = useState(selectedTime);

  const dates = [
    { day: 'Mon', num: '24' },
    { day: 'Tue', num: '25' },
    { day: 'Wed', num: '26' },
    { day: 'Thu', num: '27' },
    { day: 'Fri', num: '28' },
    { day: 'Sat', num: '29' },
  ];

  const morningSlots = ['10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM'];
  const afternoonSlots = ['12:30 PM', '01:00 PM', '02:00 PM', '03:30 PM', '04:00 PM'];
  const eveningSlots = ['05:00 PM', '05:30 PM', '06:00 PM'];

  return (
    <div className="h-full bg-white flex flex-col">
      <div className="bg-white px-4 py-5 flex items-center shadow-sm sticky top-0 z-10 pt-8">
        <button onClick={onBack} className="p-2 -ml-2 rounded-full hover:bg-gray-50 text-gray-900">
          <ChevronLeft size={24} />
        </button>
        <h2 className="text-lg font-bold ml-2">Date & Time</h2>
      </div>

      <div className="flex-1 overflow-y-auto w-full custom-scrollbar">
        <div className="p-6">
          <h3 className="font-bold text-gray-900 mb-4 text-lg">Select Date</h3>
          <h4 className="text-sm font-semibold text-gray-500 mb-3">June 2026</h4>
          
          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2 mb-6">
            {dates.map((d) => (
              <button
                key={d.num}
                onClick={() => setDate(d.num)}
                className={`min-w-[64px] h-[80px] rounded-2xl flex flex-col items-center justify-center border transition-colors ${
                  date === d.num
                    ? 'border-primary bg-primary text-white shadow-md'
                    : 'border-gray-200 bg-white text-gray-700 hover:border-primary/50'
                }`}
              >
                <span className={`text-xs mb-1 font-medium ${date === d.num ? 'text-white/80' : 'text-gray-500'}`}>{d.day}</span>
                <span className="text-xl font-bold">{d.num}</span>
              </button>
            ))}
          </div>

          <div className="mb-6">
             <h3 className="font-bold text-gray-900 mb-4 mt-8">Morning</h3>
             <div className="grid grid-cols-3 gap-3">
               {morningSlots.map((t) => (
                 <button
                   key={t}
                   onClick={() => setTime(t)}
                   className={`py-2 text-center rounded-lg text-sm transition-all ${
                     time === t
                       ? 'bg-primary text-white shadow-md shadow-primary/30 font-bold border-transparent'
                       : 'border border-gray-100 bg-white text-gray-700 hover:border-primary/50'
                   }`}
                 >
                   {t}
                 </button>
               ))}
             </div>
          </div>

          <div className="mb-6">
             <h3 className="font-bold text-gray-900 mb-4">Afternoon</h3>
             <div className="grid grid-cols-3 gap-3">
               {afternoonSlots.map((t) => (
                 <button
                   key={t}
                   onClick={() => setTime(t)}
                   className={`py-2 text-center rounded-lg text-sm transition-all ${
                     time === t
                       ? 'bg-primary text-white shadow-md shadow-primary/30 font-bold border-transparent'
                       : 'border border-gray-100 bg-white text-gray-700 hover:border-primary/50'
                   }`}
                 >
                   {t}
                 </button>
               ))}
             </div>
          </div>

          <div className="mb-6">
             <h3 className="font-bold text-gray-900 mb-4">Evening</h3>
             <div className="grid grid-cols-3 gap-3">
               {eveningSlots.map((t) => (
                 <button
                   key={t}
                   onClick={() => setTime(t)}
                   className={`py-2 text-center rounded-lg text-sm transition-all ${
                     time === t
                       ? 'bg-primary text-white shadow-md shadow-primary/30 font-bold border-transparent'
                       : 'border border-gray-100 bg-white text-gray-700 hover:border-primary/50'
                   }`}
                 >
                   {t}
                 </button>
               ))}
             </div>
          </div>
        </div>
      </div>

      <div className="p-6 bg-white border-t border-gray-100">
        <button 
          onClick={() => {
            if (date && time) {
              // Creating a realistic formatted date based on selection
              const fullDate = `2026-06-${date}`;
              onNext(fullDate, time);
            }
          }}
          disabled={!date || !time}
          className="w-full bg-primary disabled:bg-gray-300 disabled:shadow-none text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-primary/20 hover:shadow-xl transition-all active:scale-95"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
