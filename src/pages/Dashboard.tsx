import React from 'react';
import VendorDashboard from '@/components/VendorDashboard';
import { Link } from 'react-router-dom';
import { Zap } from 'lucide-react';

const DashboardPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <Zap className="h-6 w-6 text-indigo-600" />
            <span className="text-xl font-bold">BookFlow</span>
          </Link>
          <div className="flex items-center gap-4">
            <div className="h-8 w-8 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs font-bold">
              JD
            </div>
          </div>
        </div>
      </header>
      <VendorDashboard />
    </div>
  );
};

export default DashboardPage;