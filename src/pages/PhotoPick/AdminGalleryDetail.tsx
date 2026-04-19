import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Upload, Download, Eye, CheckCircle2, Clock, FileJson, Share2, RefreshCw } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { showSuccess, showError } from '@/utils/toast';
import DashboardLayout from '@/components/DashboardLayout';
import { fetchPhotosFromDrive } from '@/services/googleDrive';

const AdminGalleryDetail = () => {
  const { id } = useParams();
  const [syncLoading, setSyncLoading] = useState(false);
  const [driveFolderId, setDriveFolderId] = useState('');
  
  // Mock data untuk foto
  const [photos, setPhotos] = useState([
    { id: '1', filename: 'IMG_001.jpg', url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=800', isSelected: true, note: 'Tolong edit lebih warm' },
    { id: '2', filename: 'IMG_002.jpg', url: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800', isSelected: false, note: '' },
  ]);

  const handleSyncDrive = async () => {
    if (!driveFolderId) {
      showError('Masukkan Folder ID Google Drive terlebih dahulu.');
      return;
    }

    setSyncLoading(true);
    try {
      // Ganti 'YOUR_API_KEY' dengan API Key Google Cloud Anda
      // Untuk demo, kita simulasikan hasilnya
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const mockDrivePhotos = [
        { id: 'd1', filename: 'DRIVE_001.jpg', url: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=800', isSelected: false, note: '' },
        { id: 'd2', filename: 'DRIVE_002.jpg', url: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?q=80&w=800', isSelected: false, note: '' },
      ];

      setPhotos([...photos, ...mockDrivePhotos]);
      showSuccess('Berhasil sinkronisasi dengan Google Drive!');
      setDriveFolderId('');
    } catch (err) {
      showError('Gagal mengambil data dari Google Drive. Pastikan Folder ID benar dan folder bersifat publik.');
    } finally {
      setSyncLoading(false);
    }
  };

  const handleExportSelection = () => {
    const selected = photos.filter(p => p.isSelected);
    const data = {
      gallery_id: id,
      export_date: new Date().toISOString(),
      selected_files: selected.map(p => ({ filename: p.filename, note: p.note }))
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `FINAL_SELECTION_${id}.json`;
    a.click();
    showSuccess('File seleksi berhasil diekspor.');
  };

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-4">
          <Link to="/dashboard/galleries" className="text-gray-400 hover:text-gray-900">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <h1 className="text-3xl font-bold">Arya & Siti - Wedding</h1>
          <Badge className="ml-auto bg-amber-100 text-amber-700 border-amber-200">
            Menunggu Pilihan
          </Badge>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Google Drive Sync Section */}
          <Card className="lg:col-span-1 border-none shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Share2 className="h-5 w-5 text-blue-600" />
                Google Drive Sync
              </CardTitle>
              <CardDescription>Impor foto langsung dari folder Google Drive Anda.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Folder ID</label>
                <Input 
                  placeholder="Contoh: 1aBcDeFgHiJkLmNoP..."
                  value={driveFolderId}
                  onChange={(e) => setDriveFolderId(e.target.value)}
                />
              </div>
              <Button 
                onClick={handleSyncDrive} 
                disabled={syncLoading}
                className="w-full bg-blue-600 hover:bg-blue-700"
              >
                {syncLoading ? (
                  <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <RefreshCw className="mr-2 h-4 w-4" />
                )}
                Sinkronisasi Sekarang
              </Button>
              <div className="p-3 bg-blue-50 rounded-lg border border-blue-100">
                <p className="text-[10px] text-blue-700 leading-relaxed">
                  <strong>Tips:</strong> Pastikan folder di Google Drive sudah diatur ke 
                  <em> "Anyone with the link can view"</em> agar sistem bisa membaca file.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Selection Results */}
          <Card className="lg:col-span-2 border-none shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-lg">Daftar Foto & Pilihan</CardTitle>
                <CardDescription>
                  Total {photos.length} foto dalam galeri ini.
                </CardDescription>
              </div>
              <Button variant="outline" onClick={handleExportSelection} disabled={photos.filter(p => p.isSelected).length === 0}>
                <FileJson className="mr-2 h-4 w-4" />
                Ekspor Pilihan ({photos.filter(p => p.isSelected).length})
              </Button>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {photos.map((photo) => (
                  <div key={photo.id} className="relative group aspect-square rounded-lg overflow-hidden border">
                    <img src={photo.url} className="h-full w-full object-cover" alt="" />
                    {photo.isSelected && (
                      <div className="absolute inset-0 bg-green-500/20 flex items-center justify-center">
                        <div className="bg-white rounded-full p-1 shadow-lg">
                          <CheckCircle2 className="h-6 w-6 text-green-600" />
                        </div>
                      </div>
                    )}
                    <div className="absolute bottom-0 left-0 right-0 p-2 bg-black/60 text-white text-[10px] opacity-0 group-hover:opacity-100 transition-opacity">
                      {photo.filename}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminGalleryDetail;