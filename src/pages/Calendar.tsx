import React from 'react';
import CalendarView from '@/components/CalendarView';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const CalendarPage = () => {
  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/dashboard" className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <ArrowLeft className="h-5 w-5 text-gray-500" />
          </Link>
          <h1 className="text-3xl font-bold">Calendar</h1>
        </div>
      </div>
      <CalendarView />
    </div>
  );
};

export default CalendarPage;