
import React from 'react';
import { EBOOKS } from '../constants';
import BookCard from '../components/BookCard';

const StoreScreen: React.FC = () => {
  return (
    <div className="p-4">
      <h2 className="text-3xl font-bold text-gray-800 mb-2">My E-Book Store</h2>
      <p className="text-gray-600 mb-8">Get exclusive access to my curated collections of recipes and business guides.</p>
      <div className="space-y-8">
        {EBOOKS.map(book => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </div>
  );
};

export default StoreScreen;
