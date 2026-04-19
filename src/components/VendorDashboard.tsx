import React from 'react';
import { 
  Calendar as CalendarIcon, 
  Settings, 
  Users, 
  TrendingUp,
  CheckCircle2,
  Clock,
  ArrowRight,
  Copy,
  ExternalLink
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import DashboardCharts from './DashboardCharts';
import { showSuccess } from '@/utils/toast';

const VendorDashboard = () => {
  const stats = [
    { title: 'Total Pesanan', value: '24', icon: CalendarIcon, color: 'text-blue-600' },
    { title: 'Menunggu', value: '5', icon: Clock, color: 'text-amber-600' },
    { title: 'Dikonfirmasi', value: '19', icon: CheckCircle2, color: 'text-green-600' },
    { title: 'Pendapatan', value: 'Rp 12.450.000', icon: TrendingUp, color: 'text-indigo-600' },
  ];

  const recentBookings = [
    { id: '1', client: 'Sarah Jenkins', date: '2024-05-20', type: 'Wedding', status: 'Dikonfirmasi' },
    { id: '2', client: 'Michael Chen', date: '2024-05-22', type: 'Portrait', status: 'Menunggu' },
    { id: '3', client: 'Emma Wilson', date: '2024-05-25', type: 'Corporate', status: 'Dikonfirmasi' },
  ];

  const copyBookingLink = () => {
    const link = `${window.location.origin}/book/my-studio`;
    navigator.clipboard.writeText(link);
    showSuccess('Link booking berhasil disalin!');
  };

  return (
    <div className="p-6 space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard Vendor</h1>
          <p className="text-gray-500">Selamat datang kembali, kelola pesanan dan otomasi Anda.</p>
        </div>
        <div className="flex gap-3">
          <Link to="/settings">
            <Button variant="outline">
              <Settings className="mr-2 h-4 w-4" />
              Pengaturan
            </Button>
          </Link>
          <Link to="/calendar">
            <Button className="bg-indigo-600">
              <CalendarIcon className="mr-2 h-4 w-4" />
              Lihat Kalender
            </Button>
          </Link>
        </div>
      </div>

      {/* Booking Link Card */}
      <Card className="bg-indigo-600 text-white border-none shadow-lg overflow-hidden relative">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <Copy className="h-32 w-32" />
        </div>
        <CardContent className="p-8 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold">Link Booking Publik Anda</h2>
              <p className="text-indigo-100">Bagikan link ini ke klien Anda untuk mulai menerima pesanan otomatis.</p>
            </div>
            <div className="flex gap-3 w-full md:w-auto">
              <Button 
                onClick={copyBookingLink}
                className="bg-white text-indigo-600 hover:bg-indigo-50 flex-1 md:flex-none"
              >
                <Copy className="mr-2 h-4 w-4" />
                Salin Link
              </Button>
              <Link to="/book/my-studio" target="_blank">
                <Button variant="outline" className="border-white text-white hover:bg-indigo-700 flex-1 md:flex-none">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Pratinjau
                </Button>
              </Link>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <Card key={i} className="hover:shadow-md transition-shadow border-none shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-500">{stat.title}</CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <DashboardCharts />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 border-none shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Pesanan Terbaru</CardTitle>
            <Link to="/bookings" className="text-sm text-indigo-600 hover:underline flex items-center">
              Lihat semua <ArrowRight className="ml-1 h-3 w-3" />
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentBookings.map((booking) => (
                <div key={booking.id} className="flex items-center justify-between p-4 border rounded-xl hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
                      {booking.client[0]}
                    </div>
                    <div>
                      <p className="font-medium">{booking.client}</p>
                      <p className="text-sm text-gray-500">{booking.type} • {booking.date}</p>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    booking.status === 'Dikonfirmasi' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                  }`}>
                    {booking.status}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle>Status Otomasi</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded bg-blue-100 flex items-center justify-center">
                  <CalendarIcon className="h-4 w-4 text-blue-600" />
                </div>
                <span className="text-sm font-medium">Google Calendar</span>
              </div>
              <span className="text-xs text-green-600 font-bold">TERHUBUNG</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded bg-green-100 flex items-center justify-center">
                  <Users className="h-4 w-4 text-green-600" />
                </div>
                <span className="text-sm font-medium">WhatsApp (Fonnte)</span>
              </div>
              <span className="text-xs text-green-600 font-bold">TERHUBUNG</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded bg-indigo-100 flex items-center justify-center">
                  <TrendingUp className="h-4 w-4 text-indigo-600" />
                </div>
                <span className="text-sm font-medium">Invoice PDF</span>
              </div>
              <span className="text-xs text-green-600 font-bold">AKTIF</span>
            </div>
            <Button className="w-full mt-4" variant="outline">Tes Otomasi</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default VendorDashboard;