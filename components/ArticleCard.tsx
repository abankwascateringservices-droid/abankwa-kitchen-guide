
import React from 'react';
import type { Article } from '../types';

interface ArticleCardProps {
  article: Article;
  onClick: () => void;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article, onClick }) => {
  return (
    <div 
        className="bg-white rounded-lg shadow-md overflow-hidden mb-4 cursor-pointer transform hover:scale-105 transition-transform duration-300"
        onClick={onClick}
    >
      <img src={article.imageUrl} alt={article.title} className="w-full h-40 object-cover" />
      <div className="p-4">
        <p className="text-sm text-gray-500">{article.category}</p>
        <h3 className="text-lg font-semibold text-gray-800 mt-1">{article.title}</h3>
        <p className="text-gray-600 mt-2 text-sm">{article.summary}</p>
      </div>
    </div>
  );
};

export default ArticleCard;
