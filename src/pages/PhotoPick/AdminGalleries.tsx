import React, { useState, useEffect } from 'react';
import { Plus, Image as ImageIcon, Clock, ChevronRight, Loader2, Search, Lock, Calendar, Printer, Activity, CheckCircle2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
import { format } from 'date-fns';

const AdminGalleries = () => {
  const [galleries, setGalleries] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [newGallery, setNewGallery] = useState({
    client_name: '',
    event_name: '',
    max_selection: 30,
    password: '',
    expires_at: '',
    enable_print: false
  });

  useEffect(() => {
    loadGalleries();
  }, []);

  const loadGalleries = async () => {
    try {
      const data = await photoPickService.getGalleries();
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
      setNewGallery({ client_name: '', event_name: '', max_selection: 30, password: '', expires_at: '', enable_print: false });
      loadGalleries();
    } catch (err) {
      showError('Gagal membuat galeri.');
    }
  };

  const filteredGalleries = galleries.filter(g => 
    g.client_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    g.event_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Photo Pick Pro</h1>
            <p className="text-gray-500">Manajemen seleksi foto profesional ala Fastpik.</p>
          </div>
          
          <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
            <DialogTrigger asChild>
              <Button className="bg-stone-900 hover:bg-stone-800 text-white rounded-none px-6">
                <Plus className="mr-2 h-4 w-4" />
                Project Baru
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>Buat Project Seleksi Baru</DialogTitle>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label>Nama Klien</Label>
                    <Input placeholder="Arya & Siti" value={newGallery.client_name} onChange={(e) => setNewGallery({...newGallery, client_name: e.target.value})} />
                  </div>
                  <div className="grid gap-2">
                    <Label>Nama Event</Label>
                    <Input placeholder="Wedding" value={newGallery.event_name} onChange={(e) => setNewGallery({...newGallery, event_name: e.target.value})} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label>Limit Foto Edit</Label>
                    <Input type="number" value={newGallery.max_selection} onChange={(e) => setNewGallery({...newGallery, max_selection: parseInt(e.target.value)})} />
                  </div>
                  <div className="grid gap-2">
                    <Label>Password Akses</Label>
                    <Input placeholder="Opsional" value={newGallery.password} onChange={(e) => setNewGallery({...newGallery, password: e.target.value})} />
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label>Masa Aktif Link</Label>
                  <Input type="date" value={newGallery.expires_at} onChange={(e) => setNewGallery({...newGallery, expires_at: e.target.value})} />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsCreateOpen(false)}>Batal</Button>
                <Button onClick={handleCreate} className="bg-stone-900">Buat Link Gallery</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        <Tabs defaultValue="projects" className="w-full">
          <TabsList className="bg-transparent border-b rounded-none w-full justify-start h-12 p-0 mb-6">
            <TabsTrigger value="projects" className="rounded-none border-b-2 border-transparent data-[state=active]:border-stone-900 data-[state=active]:bg-transparent px-6 font-bold uppercase tracking-widest text-xs">Daftar Project</TabsTrigger>
            <TabsTrigger value="status" className="rounded-none border-b-2 border-transparent data-[state=active]:border-stone-900 data-[state=active]:bg-transparent px-6 font-bold uppercase tracking-widest text-xs">Status Klien (Live)</TabsTrigger>
          </TabsList>

          <TabsContent value="projects" className="space-y-6">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input placeholder="Cari project..." className="pl-10" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
            </div>

            <div className="grid grid-cols-1 gap-4">
              {loading ? (
                <div className="py-20 flex justify-center"><Loader2 className="h-8 w-8 animate-spin text-stone-400" /></div>
              ) : filteredGalleries.map((gallery) => (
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
                            <div className="flex items-center gap-3 mt-1">
                              <span className="text-xs text-gray-500 flex items-center gap-1">
                                <Calendar className="h-3 w-3" /> {new Date(gallery.created_at).toLocaleDateString('id-ID')}
                              </span>
                              {gallery.password && (
                                <span className="text-xs text-amber-600 flex items-center gap-1 font-medium">
                                  <Lock className="h-3 w-3" /> Protected
                                </span>
                              )}
                              {gallery.expires_at && (
                                <span className="text-xs text-red-500 flex items-center gap-1 font-medium">
                                  <Clock className="h-3 w-3" /> Exp: {format(new Date(gallery.expires_at), 'dd MMM')}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-8 md:w-1/2 justify-end">
                          <div className="text-center">
                            <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-1">Limit Edit</p>
                            <p className="font-medium">{gallery.max_selection}</p>
                          </div>
                          <Badge variant="outline" className={gallery.status === 'pending' ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'}>
                            {gallery.status.toUpperCase()}
                          </Badge>
                          <ChevronRight className="h-5 w-5 text-gray-300 group-hover:text-gray-900 transition-colors" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="status">
            <div className="grid grid-cols-1 gap-4">
              {filteredGalleries.map((gallery) => (
                <Card key={gallery.id} className="border-none shadow-sm">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <Activity className="h-4 w-4 text-blue-500" />
                        <span className="font-bold text-sm">{gallery.client_name}</span>
                      </div>
                      <Badge className="bg-blue-50 text-blue-700 hover:bg-blue-50 border-none text-[10px]">SEDANG MEMILIH</Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-[10px] uppercase tracking-widest font-bold text-gray-400">
                        <span>Progres Seleksi</span>
                        <span>12 / {gallery.max_selection} Foto</span>
                      </div>
                      <Progress value={(12 / gallery.max_selection) * 100} className="h-2" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default AdminGalleries;