
import React from 'react';
import type { User } from '../types';
import { LeafIcon, LogoutIcon } from './icons/MiscIcons';

interface HeaderProps {
  user: User;
  totalPoints: number;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, totalPoints, onLogout }) => {
  return (
    <header className="bg-white shadow-md p-4 flex justify-between items-center z-10 w-full">
      <div className="flex items-center">
        <LeafIcon className="w-8 h-8 text-eco-green" />
        <h1 className="text-xl font-bold text-eco-green-dark ml-2">EcoTrek</h1>
      </div>
      <div className="flex items-center">
        <div className="text-right mr-4">
          <p className="font-semibold text-eco-text">{user.name}</p>
          <p className="text-sm text-eco-secondary font-bold">{totalPoints} Points</p>
        </div>
        <button onClick={onLogout} className="text-gray-500 hover:text-eco-green-dark">
          <LogoutIcon className="w-6 h-6" />
        </button>
      </div>
    </header>
  );
};

export default Header;
