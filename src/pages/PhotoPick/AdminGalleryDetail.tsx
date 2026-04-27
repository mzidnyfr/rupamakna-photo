import React, { useState, useRef, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, Upload, RefreshCw, ImageOff, Loader2, 
  CheckCircle2, FileUp, Download, MessageSquare, Cloud, Info, Share2
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { showSuccess, showError } from '@/utils/toast';
import DashboardLayout from '@/components/DashboardLayout';
import { photoPickService } from '@/services/photoPickService';
import { fetchPhotosFromDrive } from '@/services/googleDrive';
import { cn } from '@/lib/utils';

const AdminGalleryDetail = () => {
  const { id } = useParams();
  const [uploading, setUploading] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [photos, setPhotos] = useState<any[]>([]);
  const [galleryInfo, setGalleryInfo] = useState<any>(null);
  const [driveFolderId, setDriveFolderId] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    loadData();
  }, [id]);

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await photoPickService.getGallery(id!);
      setGalleryInfo(data);
      
      const optimizedPhotos = data.photos.map((p: any) => {
        const isDrive = p.url.includes('googleusercontent.com') || p.url.includes('drive.google.com');
        const thumb = isDrive ? p.url.replace(/=s\d+.*$/, '=s300-rw') : p.url;
        return { ...p, displayUrl: thumb };
      });
      
      setPhotos(optimizedPhotos);
    } catch (err) {
      console.error("Gagal memuat data:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSyncDrive = async () => {
    if (!driveFolderId) {
      showError('Masukkan Folder ID Google Drive terlebih dahulu.');
      return;
    }

    setSyncing(true);
    try {
      const drivePhotos = await fetchPhotosFromDrive(driveFolderId);
      if (drivePhotos.length === 0) {
        showError('Tidak ada foto ditemukan di folder tersebut.');
        return;
      }

      await photoPickService.syncDrivePhotos(id!, drivePhotos);
      showSuccess(`${drivePhotos.length} foto berhasil disinkronisasi!`);
      loadData();
    } catch (err: any) {
      showError(err.message || 'Gagal sinkronisasi.');
    } finally {
      setSyncing(false);
    }
  };

  const handleShareWhatsApp = () => {
    const galleryUrl = `${window.location.origin}/gallery/${id}`;
    const message = `Halo ${galleryInfo?.client_name}, berikut adalah link galeri foto Anda: ${galleryUrl}. Silakan pilih foto terbaik Anda untuk diproses ke tahap editing. Terima kasih!`;
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank');
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    setUploading(true);
    try {
      await photoPickService.uploadFiles(id!, files);
      showSuccess(`${files.length} foto berhasil diunggah!`);
      loadData();
    } catch (err) {
      showError('Gagal mengunggah.');
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const exportSelectionJSON = () => {
    const selectedPhotos = photos.filter(p => p.is_selected);
    if (selectedPhotos.length === 0) {
      showError('Belum ada foto yang dipilih.');
      return;
    }

    const exportData = {
      gallery_id: id,
      client: galleryInfo?.client_name || 'Client',
      selected_files: selectedPhotos.map(p => ({
        filename: p.filename,
        note: p.client_note || ''
      }))
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `selection_${id}.json`;
    link.click();
  };

  return (
    <DashboardLayout>
      <div className="p-6 space-y-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link to="/dashboard/galleries" className="text-gray-400 hover:text-gray-900">
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <div>
              <h1 className="text-3xl font-bold">{galleryInfo?.client_name || 'Detail Galeri'}</h1>
              <p className="text-sm text-gray-500">{galleryInfo?.event_name} • ID: {id}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" onClick={handleShareWhatsApp}>
              <MessageSquare className="mr-2 h-4 w-4 text-green-600" />
              Kirim WA
            </Button>
            <Button onClick={exportSelectionJSON} disabled={photos.filter(p => p.is_selected).length === 0}>
              <Download className="mr-2 h-4 w-4" />
              Ekspor JSON
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="space-y-6">
            <Card className="border-none shadow-sm bg-blue-50/50">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2 text-blue-900">
                  <Cloud className="h-5 w-5" />
                  Google Drive Sync
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Input 
                  placeholder="Folder ID..." 
                  value={driveFolderId}
                  onChange={(e) => setDriveFolderId(e.target.value)}
                />
                <Button className="w-full bg-blue-600" onClick={handleSyncDrive} disabled={syncing}>
                  {syncing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <RefreshCw className="mr-2 h-4 w-4" />}
                  Sinkronisasi
                </Button>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Upload className="h-5 w-5" />
                  Upload Manual
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div 
                  onClick={() => !uploading && fileInputRef.current?.click()}
                  className="border-2 border-dashed border-gray-200 rounded-xl py-10 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50"
                >
                  <FileUp className="h-10 w-10 text-gray-300 mb-2" />
                  <p className="text-sm font-medium text-gray-600">Pilih file</p>
                  <input type="file" ref={fileInputRef} onChange={handleFileChange} multiple accept="image/*" className="hidden" />
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="lg:col-span-2 border-none shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Koleksi Foto ({photos.length})</CardTitle>
              <Button variant="outline" size="sm" onClick={loadData} disabled={loading}>
                <RefreshCw className={cn("mr-2 h-3 w-3", loading && "animate-spin")} /> Refresh
              </Button>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="py-20 flex justify-center"><Loader2 className="h-8 w-8 animate-spin" /></div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {photos.map((photo) => (
                    <div key={photo.id} className={cn(
                      "group relative aspect-square rounded-lg overflow-hidden border bg-gray-100",
                      photo.is_selected && "ring-2 ring-green-500"
                    )}>
                      <img src={photo.displayUrl} className="h-full w-full object-cover" alt={photo.filename} loading="lazy" />
                      {photo.is_selected && (
                        <div className="absolute top-2 right-2 bg-green-500 text-white p-1 rounded-full shadow-lg">
                          <CheckCircle2 className="h-3 w-3" />
                        </div>
                      )}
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