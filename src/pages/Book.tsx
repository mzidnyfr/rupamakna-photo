import React from 'react';
import BookingForm from '@/components/BookingForm';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const Book = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-lg mx-auto mb-8">
        <Link to="/" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-indigo-600 transition-colors">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Home
        </Link>
      </div>
      <BookingForm />
    </div>
  );
};

export default Book;