import React from 'react';
import { Plus, Image as ImageIcon, Users, Clock, ChevronRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';
import DashboardLayout from '@/components/DashboardLayout';

const AdminGalleries = () => {
  const galleries = [
    { id: 'GAL-001', client: 'Arya & Siti', event: 'Wedding', date: '2024-05-12', status: 'pending', photos: 120, selected: 0 },
    { id: 'GAL-002', client: 'Budi & Ani', event: 'Engagement', date: '2024-05-15', status: 'editing', photos: 85, selected: 30 },
    { id: 'GAL-003', client: 'Studio Session', event: 'Portrait', date: '2024-05-18', status: 'finished', photos: 45, selected: 15 },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'editing': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'finished': return 'bg-green-100 text-green-700 border-green-200';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'pending': return 'Menunggu Pilihan';
      case 'editing': return 'Sedang Diedit';
      case 'finished': return 'Selesai';
      default: return status;
    }
  };

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6 max-w-7xl mx-auto">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Photo Pick</h1>
            <p className="text-gray-500">Kelola galeri klien dan pantau proses pemilihan foto.</p>
          </div>
          <Button className="bg-stone-900 hover:bg-stone-800 text-white rounded-none px-6">
            <Plus className="mr-2 h-4 w-4" />
            Galeri Baru
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {galleries.map((gallery) => (
            <Link key={gallery.id} to={`/dashboard/galleries/${gallery.id}`}>
              <Card className="hover:shadow-md transition-all border-none shadow-sm group">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 bg-stone-100 rounded-sm flex items-center justify-center text-stone-400 group-hover:bg-stone-900 group-hover:text-white transition-colors">
                        <ImageIcon className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg text-gray-900">{gallery.client}</h3>
                        <p className="text-sm text-gray-500">{gallery.event} • {gallery.date}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-8">
                      <div className="text-center">
                        <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-1">Foto</p>
                        <p className="font-medium">{gallery.photos}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-1">Terpilih</p>
                        <p className="font-medium">{gallery.selected}</p>
                      </div>
                      <div>
                        <Badge variant="outline" className={getStatusColor(gallery.status)}>
                          {getStatusLabel(gallery.status)}
                        </Badge>
                      </div>
                      <ChevronRight className="h-5 w-5 text-gray-300 group-hover:text-gray-900 transition-colors" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminGalleries;