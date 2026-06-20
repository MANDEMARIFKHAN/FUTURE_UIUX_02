import { Tab } from '../types';
import { Home, CalendarDays, Bell, User } from 'lucide-react';

interface BottomNavProps {
  currentTab: Tab;
  onChangeTab: (tab: Tab) => void;
}

export default function BottomNav({ currentTab, onChangeTab }: BottomNavProps) {
  const tabs = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'bookings', icon: CalendarDays, label: 'Bookings' },
    { id: 'notifications', icon: Bell, label: 'Alerts' },
    { id: 'profile', icon: User, label: 'Profile' },
  ] as const;

  return (
    <div className="bg-white border-t border-gray-100 px-6 py-3 pb-6 sm:pb-4 shadow-[0_-4px_10px_rgba(0,0,0,0.03)] z-50 rounded-b-3xl">
      <div className="flex justify-between items-center">
        {tabs.map((tab) => {
          const isActive = currentTab === tab.id;
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => onChangeTab(tab.id as Tab)}
              className="flex flex-col items-center justify-center p-2 rounded-xl transition-all duration-200 w-16"
              style={{
                color: isActive ? 'var(--color-primary)' : '#9CA3AF'
              }}
            >
              <div className={`p-1 rounded-full transition-colors ${isActive ? 'bg-primary/10' : 'bg-transparent'}`}>
                <Icon size={24} strokeWidth={isActive ? 2.5 : 2} color={isActive ? "var(--color-primary)" : "currentColor"} />
              </div>
              <span className={`text-[10px] mt-1 ${isActive ? 'font-semibold' : 'font-medium'}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
