import React from 'react';
import { Search, Filter, MoreVertical, Download, Mail, Phone } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import DashboardLayout from '@/components/DashboardLayout';
import { cn } from '@/lib/utils';

const BookingsPage = () => {
  const bookings = [
    { id: '1', client: 'Sarah Jenkins', email: 'sarah@example.com', phone: '+1234567890', date: '2024-05-20', type: 'Wedding', status: 'Confirmed', amount: 1200 },
    { id: '2', client: 'Michael Chen', email: 'michael@example.com', phone: '+1234567891', date: '2024-05-22', type: 'Portrait', status: 'Pending', amount: 450 },
    { id: '3', client: 'Emma Wilson', email: 'emma@example.com', phone: '+1234567892', date: '2024-05-25', type: 'Corporate', status: 'Confirmed', amount: 800 },
    { id: '4', client: 'David Miller', email: 'david@example.com', phone: '+1234567893', date: '2024-06-02', type: 'Event', status: 'Cancelled', amount: 600 },
  ];

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6 max-w-7xl mx-auto">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold">Bookings</h1>
          <Button className="bg-indigo-600">Export CSV</Button>
        </div>

        <Card className="border-none shadow-sm">
          <CardHeader className="pb-3">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="relative w-full md:w-96">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input placeholder="Search clients, events..." className="pl-10" />
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Filter className="mr-2 h-4 w-4" />
                  Filter
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-gray-500 uppercase bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 font-medium">Client</th>
                    <th className="px-6 py-3 font-medium">Event Details</th>
                    <th className="px-6 py-3 font-medium">Amount</th>
                    <th className="px-6 py-3 font-medium">Status</th>
                    <th className="px-6 py-3 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {bookings.map((booking) => (
                    <tr key={booking.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="font-medium text-gray-900">{booking.client}</div>
                        <div className="text-xs text-gray-500 flex items-center gap-2 mt-1">
                          <Mail className="h-3 w-3" /> {booking.email}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-gray-900">{booking.type}</div>
                        <div className="text-xs text-gray-500 mt-1">{booking.date}</div>
                      </td>
                      <td className="px-6 py-4 font-medium">${booking.amount}</td>
                      <td className="px-6 py-4">
                        <Badge variant={
                          booking.status === 'Confirmed' ? 'default' : 
                          booking.status === 'Pending' ? 'secondary' : 'destructive'
                        } className={cn(
                          booking.status === 'Confirmed' && "bg-green-100 text-green-700 hover:bg-green-100",
                          booking.status === 'Pending' && "bg-amber-100 text-amber-700 hover:bg-amber-100"
                        )}>
                          {booking.status}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <Download className="mr-2 h-4 w-4" /> Download Invoice
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Phone className="mr-2 h-4 w-4" /> Send WhatsApp
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-red-600">
                              Cancel Booking
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default BookingsPage;