import React from 'react';
import CalendarView from '@/components/CalendarView';
import DashboardLayout from '@/components/DashboardLayout';

const CalendarPage = () => {
  return (
    <DashboardLayout>
      <div className="p-6 space-y-6 max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold">Calendar</h1>
        <CalendarView />
      </div>
    </DashboardLayout>
  );
};

export default CalendarPage;