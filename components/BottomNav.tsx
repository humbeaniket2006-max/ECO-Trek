import React from 'react';
import { HomeIcon, PlusCircleIcon, ChartBarIcon, GiftIcon } from './icons/NavIcons';
import { SparklesIcon } from './icons/MiscIcons';

interface BottomNavProps {
  activeView: string;
  setActiveView: (view: string) => void;
}

const NavItem: React.FC<{
    icon: React.ReactNode;
    label: string;
    isActive: boolean;
    onClick: () => void;
}> = ({ icon, label, isActive, onClick }) => {
    const activeClass = isActive ? 'text-eco-green' : 'text-gray-400';
    return (
        <button onClick={onClick} className={`flex flex-col items-center justify-center w-full pt-2 pb-1 transition-colors duration-200 ease-in-out hover:text-eco-secondary ${activeClass}`}>
            {icon}
            <span className="text-xs">{label}</span>
        </button>
    );
};

const BottomNav: React.FC<BottomNavProps> = ({ activeView, setActiveView }) => {
  const navItems = [
    { view: 'activities', label: 'Log', icon: <HomeIcon className="w-6 h-6" /> },
    { view: 'add', label: 'Add', icon: <PlusCircleIcon className="w-8 h-8 -mt-4 bg-white rounded-full p-1 border-2 border-eco-light" /> },
    { view: 'progress', label: 'Progress', icon: <ChartBarIcon className="w-6 h-6" /> },
    { view: 'assistant', label: 'Assistant', icon: <SparklesIcon className="w-6 h-6" /> },
    { view: 'rewards', label: 'Rewards', icon: <GiftIcon className="w-6 h-6" /> },
  ];

  return (
    <footer className="bg-white shadow-[0_-2px_5px_-1px_rgba(0,0,0,0.1)] w-full">
      <nav className="flex justify-around items-center">
        {navItems.map(item => (
          <NavItem 
            key={item.view}
            icon={item.icon}
            label={item.label}
            isActive={activeView === item.view}
            onClick={() => setActiveView(item.view)}
          />
        ))}
      </nav>
    </footer>
  );
};

export default BottomNav;
