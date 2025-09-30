
import React, { useState, useRef, useEffect } from 'react';
import { DIET_ARTICLES } from '../constants';
import ArticleCard from '../components/ArticleCard';
import type { Article, ChatMessage } from '../types';
import { askGemini } from '../services/geminiService';

const DietScreen: React.FC = () => {
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async () => {
    if (!userInput.trim() || isLoading) return;

    const newMessages: ChatMessage[] = [...messages, { role: 'user', text: userInput }];
    setMessages(newMessages);
    setUserInput('');
    setIsLoading(true);

    const geminiHistory = newMessages.map(msg => ({
      role: msg.role,
      parts: [{ text: msg.text }]
    }));
    
    // We pass all but the last message (the new user input) as history
    const responseText = await askGemini(userInput, geminiHistory.slice(0, -1));
    
    setMessages(prev => [...prev, { role: 'model', text: responseText }]);
    setIsLoading(false);
  };
  
  if (selectedArticle) {
    return (
      <div className="p-4">
        <button onClick={() => setSelectedArticle(null)} className="mb-4 text-green-600 font-semibold">&larr; Back to articles</button>
        <img src={selectedArticle.imageUrl} alt={selectedArticle.title} className="w-full h-48 object-cover rounded-lg mb-4"/>
        <h2 className="text-2xl font-bold mb-2">{selectedArticle.title}</h2>
        <p className="text-sm text-gray-500 mb-4">{selectedArticle.category}</p>
        <div className="text-gray-700 space-y-4">
          {selectedArticle.content.map((p, i) => <p key={i}>{p}</p>)}
        </div>
      </div>
    );
  }

  return (
    <div className="p-4">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Diet & Food Safety</h2>
      <div>
        {DIET_ARTICLES.map(article => (
          <ArticleCard key={article.id} article={article} onClick={() => setSelectedArticle(article)} />
        ))}
      </div>
      
      <div className="mt-8 bg-white rounded-xl shadow-lg p-4">
        <h3 className="text-xl font-semibold text-center mb-4 text-gray-800">Ask Abankwa's Assistant</h3>
        <div className="h-64 overflow-y-auto bg-gray-50 p-3 rounded-lg flex flex-col space-y-3">
          {messages.length === 0 && (
            <div className="flex-grow flex items-center justify-center text-gray-500">
              <p>Ask a question about diet or food safety!</p>
            </div>
          )}
          {messages.map((msg, index) => (
            <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${msg.role === 'user' ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-800'}`}>
                {msg.text}
              </div>
            </div>
          ))}
           {isLoading && (
            <div className="flex justify-start">
               <div className="bg-gray-200 text-gray-800 px-4 py-2 rounded-2xl">
                <span className="animate-pulse">...</span>
               </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>
        <div className="mt-4 flex">
          <input
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Type your question..."
            className="flex-grow border border-gray-300 rounded-l-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            disabled={isLoading}
          />
          <button 
            onClick={handleSendMessage}
            className="bg-green-600 text-white px-5 py-2 rounded-r-full hover:bg-green-700 disabled:bg-green-300"
            disabled={isLoading}
            >
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default DietScreen;
