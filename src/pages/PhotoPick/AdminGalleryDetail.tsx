import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, FileJson, Share2, RefreshCw, ImageOff } from 'lucide-react';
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
  const [driveInput, setDriveInput] = useState('');
  const [photos, setPhotos] = useState<any[]>([]); // Mulai dengan galeri kosong

  const extractFolderId = (input: string) => {
    const match = input.match(/folders\/([a-zA-Z0-9-_]+)/);
    return match ? match[1] : input.split('?')[0].trim();
  };

  const handleSyncDrive = async () => {
    const folderId = extractFolderId(driveInput);
    if (!folderId) {
      showError('Masukkan ID Folder yang valid.');
      return;
    }

    setSyncLoading(true);
    try {
      const drivePhotos = await fetchPhotosFromDrive(folderId);
      
      if (drivePhotos.length === 0) {
        showError('Folder kosong atau tidak ditemukan file gambar.');
      } else {
        setPhotos(drivePhotos.map(p => ({
          id: p.driveId,
          filename: p.filename,
          url: p.url,
          isSelected: false,
          note: ''
        })));
        showSuccess(`Berhasil memuat ${drivePhotos.length} foto.`);
        setDriveInput('');
      }
    } catch (err) {
      showError('Gagal akses Drive. Pastikan folder di-set "Anyone with the link can view".');
    } finally {
      setSyncLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-4">
          <Link to="/dashboard/galleries" className="text-gray-400 hover:text-gray-900">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <h1 className="text-3xl font-bold">Detail Galeri</h1>
          <Badge className="ml-auto bg-amber-100 text-amber-700 border-amber-200">Menunggu Pilihan</Badge>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Share2 className="h-5 w-5 text-blue-600" />
                Google Drive Sync
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input 
                placeholder="Tempel Link Folder Drive..."
                value={driveInput}
                onChange={(e) => setDriveInput(e.target.value)}
              />
              <Button onClick={handleSyncDrive} disabled={syncLoading} className="w-full bg-blue-600">
                {syncLoading ? <RefreshCw className="mr-2 h-4 w-4 animate-spin" /> : <RefreshCw className="mr-2 h-4 w-4" />}
                Sinkronisasi
              </Button>
            </CardContent>
          </Card>

          <Card className="lg:col-span-2 border-none shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Foto ({photos.length})</CardTitle>
            </CardHeader>
            <CardContent>
              {photos.length === 0 ? (
                <div className="py-20 text-center border-2 border-dashed rounded-xl text-gray-400">
                  <ImageOff className="h-12 w-12 mx-auto mb-4 opacity-20" />
                  <p>Belum ada foto. Silakan sinkronisasi dengan Google Drive.</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {photos.map((photo) => (
                    <div key={photo.id} className="relative aspect-square rounded-lg overflow-hidden border bg-gray-50">
                      <img 
                        src={photo.url} 
                        className="h-full w-full object-cover" 
                        alt={photo.filename}
                        loading="lazy"
                      />
                      <div className="absolute bottom-0 left-0 right-0 p-2 bg-black/40 text-white text-[9px] truncate">
                        {photo.filename}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminGalleryDetail;