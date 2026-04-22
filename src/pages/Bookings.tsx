import React, { useState } from 'react';
import { Search, Filter, MoreVertical, Download, Mail, Phone, CheckCircle2, XCircle, Clock } from 'lucide-react';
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
import { showSuccess } from '@/utils/toast';

const BookingsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [bookings, setBookings] = useState([
    { id: '1', client: 'Sarah Jenkins', email: 'sarah@example.com', phone: '+1234567890', date: '2024-05-20', type: 'Wedding', status: 'Confirmed', amount: 1200000 },
    { id: '2', client: 'Michael Chen', email: 'michael@example.com', phone: '+1234567891', date: '2024-05-22', type: 'Portrait', status: 'Pending', amount: 450000 },
    { id: '3', client: 'Emma Wilson', email: 'emma@example.com', phone: '+1234567892', date: '2024-05-25', type: 'Corporate', status: 'Confirmed', amount: 800000 },
    { id: '4', client: 'David Miller', email: 'david@example.com', phone: '+1234567893', date: '2024-06-02', type: 'Event', status: 'Cancelled', amount: 600000 },
  ]);

  const updateStatus = (id: string, newStatus: string) => {
    setBookings(prev => prev.map(b => b.id === id ? { ...b, status: newStatus } : b));
    showSuccess(`Status pesanan berhasil diubah menjadi ${newStatus}`);
  };

  const filteredBookings = bookings.filter(b => 
    b.client.toLowerCase().includes(searchTerm.toLowerCase()) || 
    b.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6 max-w-7xl mx-auto">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Bookings</h1>
            <p className="text-gray-500">Kelola semua reservasi dan status pembayaran klien.</p>
          </div>
          <Button className="bg-stone-900">Export CSV</Button>
        </div>

        <Card className="border-none shadow-sm">
          <CardHeader className="pb-3">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="relative w-full md:w-96">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input 
                  placeholder="Cari klien atau jenis event..." 
                  className="pl-10" 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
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
                  {filteredBookings.map((booking) => (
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
                      <td className="px-6 py-4 font-medium">Rp {booking.amount.toLocaleString('id-ID')}</td>
                      <td className="px-6 py-4">
                        <Badge variant={
                          booking.status === 'Confirmed' ? 'default' : 
                          booking.status === 'Pending' ? 'secondary' : 'destructive'
                        } className={cn(
                          "rounded-full px-3 py-1",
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
                          <DropdownMenuContent align="end" className="w-48">
                            <DropdownMenuItem onClick={() => updateStatus(booking.id, 'Confirmed')}>
                              <CheckCircle2 className="mr-2 h-4 w-4 text-green-600" /> Konfirmasi
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => updateStatus(booking.id, 'Pending')}>
                              <Clock className="mr-2 h-4 w-4 text-amber-600" /> Set Pending
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => updateStatus(booking.id, 'Cancelled')} className="text-red-600">
                              <XCircle className="mr-2 h-4 w-4" /> Batalkan
                            </DropdownMenuItem>
                            <div className="h-px bg-gray-100 my-1" />
                            <DropdownMenuItem>
                              <Download className="mr-2 h-4 w-4" /> Unduh Invoice
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Phone className="mr-2 h-4 w-4" /> WhatsApp Klien
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filteredBookings.length === 0 && (
                <div className="py-10 text-center text-gray-400">
                  Tidak ada pesanan yang ditemukan.
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default BookingsPage;