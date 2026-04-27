import React from 'react';
import { Helmet } from 'react-helmet-async';
import BookingForm from '@/components/BookingForm';
import { ArrowLeft, Zap } from 'lucide-react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { VENDORS, VendorId } from '@/data/vendors';

const Book = () => {
  const { vendorId } = useParams<{ vendorId: string }>();
  
  const vendor = vendorId ? VENDORS[vendorId as VendorId] : null;

  if (!vendor) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <Helmet>
        <title>Booking {vendor.name} | Rupamakna Creative</title>
        <meta name="description" content={`Reservasi layanan ${vendor.category} di ${vendor.name}. Proses cepat, otomatis, dan terpercaya.`} />
      </Helmet>

      <div className="max-w-lg mx-auto mb-8 flex items-center justify-between">
        <Link to="/" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-indigo-600 transition-colors">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Kembali
        </Link>
        <div className="flex items-center gap-2">
          <Zap className="h-5 w-5 text-indigo-600" />
          <span className="font-bold text-gray-900">BookFlow</span>
        </div>
      </div>
      
      <div className="max-w-lg mx-auto mb-8 text-center">
        <p className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-1">{vendor.category}</p>
        <h1 className="text-3xl font-black text-gray-900">{vendor.name}</h1>
        <p className="text-gray-500 mt-2">{vendor.description}</p>
      </div>

      <BookingForm vendor={vendor} />
      
      <div className="mt-12 text-center">
        <p className="text-xs text-gray-400 uppercase tracking-widest">Powered by BookFlow Automation</p>
      </div>
    </div>
  );
};

export default Book;