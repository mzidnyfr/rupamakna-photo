import React, { useState } from 'react';
import { 
  Search, Filter, MoreVertical, Download, Mail, Phone, 
  CheckCircle2, XCircle, Clock, Eye, ExternalLink, User, Calendar, MapPin, CreditCard
} from 'lucide-react';
<dyad-write path="src/pages/Bookings.tsx" description="Menambahkan modal detail pesanan untuk meninjau informasi klien dan bukti transfer secara lengkap.">
import React, { useState } from 'react';
import { 
  Search, Filter, MoreVertical, Download, Mail, Phone, 
  CheckCircle2, XCircle, Clock, Eye, ExternalLink, User, Calendar, MapPin, CreditCard
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle,
  DialogDescription
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import DashboardLayout from '@/components/DashboardLayout';
import { cn } from '@/lib/utils';
import { showSuccess } from '@/utils/toast';

const BookingsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBooking, setSelectedBooking] = useState<any>(null);
  const [bookings, setBookings] = useState([
    { 
      id: '1', 
      client: 'Sarah Jenkins', 
      email: 'sarah@example.com', 
      phone: '08123456789', 
      date: '2024-05-20', 
      time: '10:00',
      type: 'Wedding', 
      package: 'Ruby Package',
      status: 'Confirmed', 
      amount: 2850000,
      location: 'Gedung Apollo, Ponorogo',
      proofUrl: 'https://placeholder.svg'
    },
    { 
      id: '2', 
      client: 'Michael Chen', 
      email: 'michael@example.com', 
      phone: '085235111741', 
      date: '2024-05-22', 
      time: '15:30',
      type: 'Portrait', 
      package: 'Makna Personal',
      status: 'Pending', 
      amount: 400000,
      location: 'Studio Rupamakna',
      proofUrl: 'https://placeholder.svg'
    },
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
          <Button className="bg-stone-900 rounded-none">Export CSV</Button>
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
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="icon" onClick={() => setSelectedBooking(booking)}>
                            <Eye className="h-4 w-4 text-stone-500" />
                          </Button>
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
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Booking Detail Dialog */}
        <Dialog open={!!selectedBooking} onOpenChange={() => setSelectedBooking(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold">Detail Pesanan</DialogTitle>
              <DialogDescription>Informasi lengkap mengenai reservasi klien.</DialogDescription>
            </DialogHeader>
            
            {selectedBooking && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4">
                <div className="space-y-6">
                  <div className="space-y-4">
                    <h4 className="text-xs font-black uppercase tracking-widest text-stone-400">Informasi Klien</h4>
                    <div className="space-y-2">
                      <div className="flex items-center gap-3 text-sm">
                        <User className="h-4 w-4 text-stone-400" />
                        <span className="font-medium">{selectedBooking.client}</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <Mail className="h-4 w-4 text-stone-400" />
                        <span>{selectedBooking.email}</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <Phone className="h-4 w-4 text-stone-400" />
                        <span>{selectedBooking.phone}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="text-xs font-black uppercase tracking-widest text-stone-400">Detail Event</h4>
                    <div className="space-y-2">
                      <div className="flex items-center gap-3 text-sm">
                        <Calendar className="h-4 w-4 text-stone-400" />
                        <span>{selectedBooking.date} pukul {selectedBooking.time}</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <MapPin className="h-4 w-4 text-stone-400" />
                        <span>{selectedBooking.location}</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <Badge variant="outline" className="bg-stone-100">{selectedBooking.package}</Badge>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="space-y-4">
                    <h4 className="text-xs font-black uppercase tracking-widest text-stone-400">Bukti Transfer DP</h4>
                    <div className="aspect-[4/3] bg-stone-100 rounded-lg border-2 border-dashed border-stone-200 flex items-center justify-center overflow-hidden group relative">
                      <img src={selectedBooking.proofUrl} alt="Bukti Transfer" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <Button variant="secondary" size="sm" className="rounded-none">
                          <ExternalLink className="mr-2 h-4 w-4" /> Lihat Full
                        </Button>
                      </div>
                    </div>
                  </div>

                  <div className="bg-stone-50 p-4 rounded-lg border border-stone-100">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs text-stone-500">Total Biaya</span>
                      <span className="font-bold">Rp {selectedBooking.amount.toLocaleString('id-ID')}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs text-stone-500">Status</span>
                      <Badge className={selectedBooking.status === 'Confirmed' ? 'bg-green-500' : 'bg-amber-500'}>
                        {selectedBooking.status}
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
};

export default BookingsPage;