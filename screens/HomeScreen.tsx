import React from 'react';
// Fix: `Screen` is an enum used as a value, so it must be imported directly, not as a type.
import { Screen } from '../types';

interface HomeScreenProps {
  setActiveScreen: (screen: Screen) => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ setActiveScreen }) => {

  const navigationCards = [
    { screen: Screen.Diet, title: 'Diet & Safety', description: 'Healthy eating tips & Q&A.', color: 'bg-green-500' },
    { screen: Screen.Prep, title: 'Prep & Storage', description: 'Guides to master your kitchen.', color: 'bg-blue-500' },
    { screen: Screen.Business, title: 'Business Ideas', description: 'Start your own food venture.', color: 'bg-yellow-500' },
    { screen: Screen.Store, title: 'E-Book Store', description: 'Get my exclusive recipe books.', color: 'bg-red-500' },
  ];

  return (
    <div className="p-6">
      <header className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800">Abankwa's Kitchen</h1>
        <p className="text-lg text-gray-600 mt-2">Your Ultimate Culinary Guide</p>
      </header>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {navigationCards.map(card => (
          <div 
            key={card.title}
            onClick={() => setActiveScreen(card.screen)}
            className={`${card.color} text-white p-6 rounded-xl shadow-lg cursor-pointer transform hover:-translate-y-1 transition-transform duration-300`}
          >
            <h2 className="text-2xl font-bold">{card.title}</h2>
            <p className="mt-2">{card.description}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 text-center bg-white p-6 rounded-xl shadow-md">
          <h3 className="text-xl font-semibold text-gray-800">About Chef Samuel</h3>
          <p className="text-gray-600 mt-3">
              With over 20 years of culinary experience, I'm here to share my passion for food with you. Explore the app to learn, cook, and grow.
          </p>
          <button 
            onClick={() => setActiveScreen(Screen.About)}
            className="mt-4 bg-gray-800 text-white font-bold py-2 px-5 rounded-lg hover:bg-gray-900 transition-colors"
            >
              Learn More
          </button>
      </div>
    </div>
  );
};

export default HomeScreen;
