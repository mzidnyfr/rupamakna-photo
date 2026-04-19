import React from 'react';
import BookingForm from '@/components/BookingForm';
import { ArrowLeft, Zap } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';

const Book = () => {
  const { vendorId } = useParams();
  
  // In a real app, we would fetch vendor details based on vendorId
  const vendorName = vendorId ? vendorId.charAt(0).toUpperCase() + vendorId.slice(1) : "Creative Studio";

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-lg mx-auto mb-8 flex items-center justify-between">
        <Link to="/" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-indigo-600 transition-colors">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Link>
        <div className="flex items-center gap-2">
          <Zap className="h-5 w-5 text-indigo-600" />
          <span className="font-bold text-gray-900">{vendorName}</span>
        </div>
      </div>
      <BookingForm />
      <div className="mt-12 text-center">
        <p className="text-sm text-gray-400">Powered by BookFlow</p>
      </div>
    </div>
  );
};

export default Book;