
import React, { useState } from 'react';
import { Screen } from './types';
import BottomNav from './components/BottomNav';

import HomeScreen from './screens/HomeScreen';
import DietScreen from './screens/DietScreen';
import PrepScreen from './screens/PrepScreen';
import BusinessScreen from './screens/BusinessScreen';
import StoreScreen from './screens/StoreScreen';
import AboutScreen from './screens/AboutScreen';

const App: React.FC = () => {
  const [activeScreen, setActiveScreen] = useState<Screen>(Screen.Home);

  const renderScreen = () => {
    switch (activeScreen) {
      case Screen.Home:
        return <HomeScreen setActiveScreen={setActiveScreen} />;
      case Screen.Diet:
        return <DietScreen />;
      case Screen.Prep:
        return <PrepScreen />;
      case Screen.Business:
        return <BusinessScreen />;
      case Screen.Store:
        return <StoreScreen />;
      case Screen.About:
        return <AboutScreen />;
      default:
        return <HomeScreen setActiveScreen={setActiveScreen} />;
    }
  };

  return (
    <div className="max-w-lg mx-auto bg-gray-50 min-h-screen shadow-2xl flex flex-col font-sans">
      <main className="flex-grow pb-20">
        {renderScreen()}
      </main>
      <BottomNav activeScreen={activeScreen} setActiveScreen={setActiveScreen} />
    </div>
  );
};

export default App;
