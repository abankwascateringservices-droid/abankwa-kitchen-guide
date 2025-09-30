
import React from 'react';
import type { Screen } from '../types';
import { NAV_ITEMS } from '../constants';

interface BottomNavProps {
  activeScreen: Screen;
  setActiveScreen: (screen: Screen) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeScreen, setActiveScreen }) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 h-16 bg-white border-t border-gray-200 shadow-lg flex justify-around items-center max-w-lg mx-auto">
      {NAV_ITEMS.map((item) => {
        const isActive = activeScreen === item.screen;
        return (
          <button
            key={item.screen}
            onClick={() => setActiveScreen(item.screen)}
            className={`flex flex-col items-center justify-center w-full transition-colors duration-200 ${
              isActive ? 'text-green-600' : 'text-gray-500 hover:text-green-500'
            }`}
          >
            {item.icon({ className: "h-6 w-6"})}
            <span className="text-xs mt-1">{item.screen.split(' ')[0]}</span>
          </button>
        );
      })}
    </nav>
  );
};

export default BottomNav;
