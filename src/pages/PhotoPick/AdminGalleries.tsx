import React, { useState, useEffect } from 'react';
import { Plus, Image as ImageIcon, Users, Clock, ChevronRight, Loader2, Search, CheckCircle2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogFooter
} from '@/components/ui/dialog';
import { Link } from 'react-router-dom';
import DashboardLayout from '@/components/DashboardLayout';
import { photoPickService } from '@/services/photoPickService';
import { showSuccess, showError } from '@/utils/toast';
import { Progress } from '@/components/ui/progress';

const AdminGalleries = () => {
  const [galleries, setGalleries] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [newGallery, setNewGallery] = useState({
    client_name: '',
    event_name: '',
    max_selection: 30
  });

  useEffect(() => {
    loadGalleries();
  }, []);

  const loadGalleries = async () => {
    try {
      const data = await photoPickService.getGalleries();
      // Di sini kita asumsikan data galeri sudah termasuk hitungan foto terpilih
      // Jika belum, kita bisa melakukan fetch tambahan atau join di Supabase
      setGalleries(data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async () => {
    if (!newGallery.client_name || !newGallery.event_name) {
      showError('Harap isi semua bidang.');
      return;
    }

    try {
      await photoPickService.createGallery(newGallery);
      showSuccess('Galeri berhasil dibuat!');
      setIsCreateOpen(false);
      setNewGallery({ client_name: '', event_name: '', max_selection: 30 });
      loadGalleries();
    } catch (err) {
      showError('Gagal membuat galeri.');
    }
  };

  const filteredGalleries = galleries.filter(g => 
    g.client_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    g.event_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'editing': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'finished': return 'bg-green-100 text-green-700 border-green-200';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Photo Pick</h1>
            <p className="text-gray-500">Kelola galeri klien dan pantau proses pemilihan foto.</p>
          </div>
          
          <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
            <DialogTrigger asChild>
              <Button className="bg-stone-900 hover:bg-stone-800 text-white rounded-none px-6">
                <Plus className="mr-2 h-4 w-4" />
                Galeri Baru
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Buat Galeri Baru</DialogTitle>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="client">Nama Klien</Label>
                  <Input 
                    id="client" 
                    placeholder="Contoh: Arya & Siti" 
                    value={newGallery.client_name}
                    onChange={(e) => setNewGallery({...newGallery, client_name: e.target.value})}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="event">Nama Event</Label>
                  <Input 
                    id="event" 
                    placeholder="Contoh: Wedding Day" 
                    value={newGallery.event_name}
                    onChange={(e) => setNewGallery({...newGallery, event_name: e.target.value})}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="max">Maksimal Foto Dipilih</Label>
                  <Input 
                    id="max" 
                    type="number" 
                    value={newGallery.max_selection}
                    onChange={(e) => setNewGallery({...newGallery, max_selection: parseInt(e.target.value)})}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsCreateOpen(false)}>Batal</Button>
                <Button onClick={handleCreate} className="bg-stone-900">Simpan Galeri</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <Input 
            placeholder="Cari galeri..." 
            className="pl-10" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 gap-4">
          {loading ? (
            <div className="py-20 flex justify-center">
              <Loader2 className="h-8 w-8 animate-spin text-stone-400" />
            </div>
          ) : filteredGalleries.length === 0 ? (
            <Card className="border-dashed border-2 py-20 text-center text-gray-400">
              <ImageIcon className="h-12 w-12 mx-auto mb-4 opacity-20" />
              <p>Belum ada galeri yang ditemukan.</p>
            </Card>
          ) : (
            filteredGalleries.map((gallery) => (
              <Link key={gallery.id} to={`/dashboard/galleries/${gallery.id}`}>
                <Card className="hover:shadow-md transition-all border-none shadow-sm group">
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                      <div className="flex items-center gap-4 flex-1">
                        <div className="h-12 w-12 bg-stone-100 rounded-sm flex items-center justify-center text-stone-400 group-hover:bg-stone-900 group-hover:text-white transition-colors">
                          <ImageIcon className="h-6 w-6" />
                        </div>
                        <div>
                          <h3 className="font-bold text-lg text-gray-900">{gallery.client_name}</h3>
                          <p className="text-sm text-gray-500">{gallery.event_name} • {new Date(gallery.created_at).toLocaleDateString('id-ID')}</p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-8 md:w-1/2 justify-end">
                        <div className="hidden sm:block w-32">
                          <div className="flex justify-between text-[10px] uppercase tracking-widest text-gray-400 mb-1">
                            <span>Progres</span>
                            <span>{gallery.status === 'finished' ? '100%' : 'In Progress'}</span>
                          </div>
                          <Progress value={gallery.status === 'finished' ? 100 : 45} className="h-1.5" />
                        </div>
                        
                        <div className="text-center">
                          <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-1">Limit</p>
                          <p className="font-medium">{gallery.max_selection}</p>
                        </div>
                        
                        <div>
                          <Badge variant="outline" className={getStatusColor(gallery.status)}>
                            {gallery.status === 'pending' ? 'Menunggu' : gallery.status === 'editing' ? 'Editing' : 'Selesai'}
                          </Badge>
                        </div>
                        <ChevronRight className="h-5 w-5 text-gray-300 group-hover:text-gray-900 transition-colors" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminGalleries;