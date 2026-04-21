import React, { useState, useRef, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, Upload, RefreshCw, ImageOff, Loader2, 
  CheckCircle2, FileUp, Copy, ExternalLink, Download, MessageSquare, Share2 
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { showSuccess, showError } from '@/utils/toast';
import DashboardLayout from '@/components/DashboardLayout';
import { photoPickService } from '@/services/photoPickService';
import { cn } from '@/lib/utils';

const AdminGalleryDetail = () => {
  const { id } = useParams();
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(true);
  const [photos, setPhotos] = useState<any[]>([]);
  const [galleryInfo, setGalleryInfo] = useState<any>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    loadData();
  }, [id]);

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await photoPickService.getGallery(id!);
      setGalleryInfo(data);
      setPhotos(data.photos || []);
    } catch (err) {
      console.error("Gagal memuat data:", err);
    } finally {
      setLoading(false);
    }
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
      showError('Gagal mengunggah. Pastikan koneksi internet stabil.');
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const shareToWhatsApp = () => {
    const galleryUrl = `${window.location.origin}/gallery/${id}`;
    const accessCode = "ARYA2024"; // Nantinya ambil dari DB
    const message = `Halo ${galleryInfo?.client_name || 'Klien'},\n\nFoto-foto Anda sudah siap untuk dipilih! Silakan buka link galeri di bawah ini:\n\n🔗 ${galleryUrl}\n🔑 Kode Akses: *${accessCode}*\n\nSilakan pilih maksimal ${galleryInfo?.max_selection || 30} foto terbaik Anda untuk kami proses ke tahap editing.\n\nTerima kasih,\n*Rupamakna Creative*`;
    
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/?text=${encodedMessage}`, '_blank');
  };

  const exportSelectionJSON = () => {
    const selectedPhotos = photos.filter(p => p.is_selected);
    if (selectedPhotos.length === 0) {
      showError('Belum ada foto yang dipilih oleh klien.');
      return;
    }

    const exportData = {
      gallery_id: id,
      client: galleryInfo?.client_name || 'Client',
      export_date: new Date().toISOString(),
      selected_files: selectedPhotos.map(p => ({
        filename: p.filename,
        note: p.client_note || ''
      }))
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `selection_${id}_${galleryInfo?.client_name || 'client'}.json`;
    link.click();
    showSuccess('File JSON berhasil diunduh.');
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
              <p className="text-sm text-gray-500">{galleryInfo?.event_name || 'Event'} • ID: {id}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" className="text-green-600 border-green-200 hover:bg-green-50" onClick={shareToWhatsApp}>
              <MessageSquare className="mr-2 h-4 w-4" />
              Kirim ke WA
            </Button>
            <Button onClick={exportSelectionJSON} disabled={photos.filter(p => p.is_selected).length === 0}>
              <Download className="mr-2 h-4 w-4" />
              Ekspor JSON
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="space-y-6">
            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Upload className="h-5 w-5 text-stone-900" />
                  Upload Foto
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div 
                  onClick={() => !uploading && fileInputRef.current?.click()}
                  className="border-2 border-dashed border-gray-200 rounded-xl py-10 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50 transition-colors"
                >
                  <FileUp className="h-10 w-10 text-gray-300 mb-2" />
                  <p className="text-sm font-medium text-gray-600">Klik untuk pilih file</p>
                  <input 
                    type="file" 
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    multiple 
                    accept="image/*" 
                    className="hidden" 
                  />
                </div>
                {uploading && (
                  <div className="flex items-center justify-center gap-2 text-sm text-stone-600 font-medium">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sedang mengunggah...
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm bg-stone-50 border-stone-100">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-bold flex items-center gap-2 text-stone-800">
                  <CheckCircle2 className="h-4 w-4" />
                  Ringkasan Pilihan
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between text-xs">
                  <span className="text-stone-500">Total Foto:</span>
                  <span className="font-bold">{photos.length}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-stone-500">Terpilih:</span>
                  <span className="font-bold text-green-600">{photos.filter(p => p.is_selected).length}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-stone-500">Status:</span>
                  <Badge className="bg-amber-100 text-amber-700 border-amber-200 text-[10px]">
                    {galleryInfo?.status === 'pending' ? 'Menunggu Pilihan' : 'Proses Edit'}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="lg:col-span-2 border-none shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Koleksi Foto</CardTitle>
              <Button variant="outline" size="sm" onClick={loadData} disabled={loading}>
                <RefreshCw className={cn("mr-2 h-3 w-3", loading && "animate-spin")} /> Refresh
              </Button>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="py-20 flex justify-center">
                  <Loader2 className="h-8 w-8 text-stone-900 animate-spin" />
                </div>
              ) : photos.length === 0 ? (
                <div className="py-20 text-center border-2 border-dashed rounded-xl text-gray-400">
                  <ImageOff className="h-12 w-12 mx-auto mb-4 opacity-20" />
                  <p>Belum ada foto.</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {photos.map((photo) => (
                    <div key={photo.id} className={cn(
                      "group relative aspect-square rounded-lg overflow-hidden border transition-all",
                      photo.is_selected ? "ring-2 ring-green-500 border-transparent" : "bg-gray-100"
                    )}>
                      <img 
                        src={photo.url} 
                        className="h-full w-full object-cover" 
                        alt={photo.filename}
                        loading="lazy"
                      />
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