import React from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { format, startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths } from 'date-fns';

const CalendarView = () => {
  const [currentMonth, setCurrentMonth] = React.useState(new Date());
  
  // Simulated bookings for the calendar
  const bookings = [
    { id: '1', date: new Date(2024, 4, 20), title: 'Sarah Jenkins - Wedding' },
    { id: '2', date: new Date(2024, 4, 22), title: 'Michael Chen - Portrait' },
    { id: '3', date: new Date(2024, 4, 25), title: 'Emma Wilson - Corporate' },
  ];

  const renderHeader = () => (
    <div className="flex items-center justify-between px-4 py-4 border-b">
      <h2 className="text-lg font-semibold text-gray-900">
        {format(currentMonth, 'MMMM yyyy')}
      </h2>
      <div className="flex gap-2">
        <Button variant="outline" size="icon" onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}>
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="icon" onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}>
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );

  const renderDays = () => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    return (
      <div className="grid grid-cols-7 border-b bg-gray-50">
        {days.map((day) => (
          <div key={day} className="py-2 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
            {day}
          </div>
        ))}
      </div>
    );
  };

  const renderCells = () => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart);
    const endDate = endOfWeek(monthEnd);

    const calendarDays = eachDayOfInterval({
      start: startDate,
      end: endDate,
    });

    return (
      <div className="grid grid-cols-7 auto-rows-fr border-l border-t">
        {calendarDays.map((day, i) => {
          const dayBookings = bookings.filter((b) => isSameDay(b.date, day));
          return (
            <div
              key={i}
              className={cn(
                "min-h-[120px] p-2 border-r border-b transition-colors",
                !isSameMonth(day, monthStart) ? "bg-gray-50 text-gray-400" : "bg-white",
                isSameDay(day, new Date()) && "bg-indigo-50/30"
              )}
            >
              <span className={cn(
                "text-sm font-medium",
                isSameDay(day, new Date()) && "bg-indigo-600 text-white w-6 h-6 rounded-full flex items-center justify-center"
              )}>
                {format(day, 'd')}
              </span>
              <div className="mt-2 space-y-1">
                {dayBookings.map((booking) => (
                  <div
                    key={booking.id}
                    className="text-[10px] p-1 bg-indigo-100 text-indigo-700 rounded truncate font-medium border border-indigo-200"
                    title={booking.title}
                  >
                    {booking.title}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <Card className="overflow-hidden shadow-lg border-none">
      {renderHeader()}
      {renderDays()}
      {renderCells()}
    </Card>
  );
};

export default CalendarView;