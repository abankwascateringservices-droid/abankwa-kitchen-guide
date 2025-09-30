
import React, { useState, useMemo } from 'react';
import { PREP_GUIDES } from '../constants';
import ArticleCard from '../components/ArticleCard';
import SearchBar from '../components/SearchBar';
import type { Article } from '../types';

const PrepScreen: React.FC = () => {
  const [selectedGuide, setSelectedGuide] = useState<Article | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredGuides = useMemo(() => {
    return PREP_GUIDES.filter(guide => 
      guide.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      guide.summary.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  if (selectedGuide) {
    return (
      <div className="p-4">
        <button onClick={() => setSelectedGuide(null)} className="mb-4 text-green-600 font-semibold">&larr; Back to guides</button>
        <img src={selectedGuide.imageUrl} alt={selectedGuide.title} className="w-full h-48 object-cover rounded-lg mb-4"/>
        <h2 className="text-2xl font-bold mb-2">{selectedGuide.title}</h2>
        <p className="text-sm text-gray-500 mb-4">{selectedGuide.category}</p>
        <div className="text-gray-700 space-y-4">
          {selectedGuide.content.map((p, i) => <p key={i}>{p}</p>)}
        </div>
      </div>
    );
  }

  return (
    <div className="p-4">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Preparation & Storage</h2>
      <SearchBar 
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        placeholder="Search for guides..."
      />
      <div>
        {filteredGuides.length > 0 ? (
          filteredGuides.map(guide => (
            <ArticleCard key={guide.id} article={guide} onClick={() => setSelectedGuide(guide)} />
          ))
        ) : (
          <p className="text-center text-gray-500">No guides found for "{searchTerm}".</p>
        )}
      </div>
    </div>
  );
};

export default PrepScreen;
