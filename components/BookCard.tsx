
import React from 'react';
import type { Book } from '../types';

interface BookCardProps {
  book: Book;
}

const BookCard: React.FC<BookCardProps> = ({ book }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col md:flex-row mb-6">
      <img src={book.coverUrl} alt={book.title} className="w-full md:w-1/3 h-64 md:h-auto object-cover" />
      <div className="p-6 flex flex-col justify-between">
        <div>
          <h3 className="text-2xl font-bold text-gray-800">{book.title}</h3>
          <p className="text-md text-gray-500 mt-1">by {book.author}</p>
          <p className="text-gray-700 mt-4">{book.description}</p>
        </div>
        <div className="mt-6 flex justify-between items-center">
          <p className="text-2xl font-bold text-green-600">{book.price}</p>
          <a
            href={book.purchaseUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-green-700 transition-colors duration-300 shadow-md"
          >
            Buy Now
          </a>
        </div>
      </div>
    </div>
  );
};

export default BookCard;
