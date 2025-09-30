
import React, { useState } from 'react';
import { BUSINESS_IDEAS } from '../constants';
import ArticleCard from '../components/ArticleCard';
import type { Article } from '../types';

const BusinessScreen: React.FC = () => {
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  if (selectedArticle) {
    return (
      <div className="p-4">
        <button onClick={() => setSelectedArticle(null)} className="mb-4 text-green-600 font-semibold">&larr; Back to ideas</button>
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
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Small Business Ideas</h2>
      <p className="text-gray-600 mb-6">Turn your culinary passion into a profession. Explore guides and case studies to inspire your journey.</p>
      <div>
        {BUSINESS_IDEAS.map(article => (
          <ArticleCard key={article.id} article={article} onClick={() => setSelectedArticle(article)} />
        ))}
      </div>
    </div>
  );
};

export default BusinessScreen;
