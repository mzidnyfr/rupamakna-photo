import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { ArrowLeft, Loader2, Image as ImageIcon, CheckCircle, LayoutGrid, Download, Printer, Lock, Clock, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import PhotoCard from '@/components/PhotoPick/PhotoCard';
import PhotoLightbox from '@/components/PhotoPick/PhotoLightbox';
import { showSuccess, showError } from '@/utils/toast';
import { Link, useParams } from 'react-router-dom';
import { photoPickService } from '@/services/photoPickService';
import { cn } from '@/lib/utils';
import { isAfter, format } from 'date-fns';

const ClientGallery = () => {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [gallery, setGallery] = useState<any>(null);
  const [photos, setPhotos] = useState<any[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [viewMode, setViewMode] = useState<'all' | 'selected' | 'print'>('all');
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    loadGallery();
  }, [id]);

  const loadGallery = async () => {
    try {
      const data = await photoPickService.getGallery(id!);
      setGallery(data);
      
      // Cek Expiry
      if (data.expires_at && isAfter(new Date(), new Date(data.expires_at))) {
        setGallery({ ...data, isExpired: true });
      }

      setPhotos(data.photos.map((p: any) => ({
        id: p.id,
        filename: p.filename,
        url: p.url,
        thumbnailUrl: p.url.includes('google') ? p.url.replace(/=s\d+$/, '=s400-rw') : p.url,
        isSelected: p.is_selected,
        isPrintSelected: p.is_print_selected || false,
        note: p.client_note || ''
      })));
    } catch (err) {
      showError('Gagal memuat galeri.');
    } finally {
      setLoading(false);
    }
  };

  const selectedCount = photos.filter(p => p.isSelected).length;
  const printCount = photos.filter(p => p.isPrintSelected).length;

  const filteredPhotos = useMemo(() => {
    if (viewMode === 'selected') return photos.filter(p => p.isSelected);
    if (viewMode === 'print') return photos.filter(p => p.isPrintSelected);
    return photos;
  }, [photos, viewMode]);

  const toggleSelect = useCallback((photoId: string) => {
    if (gallery?.isExpired) return;
    setPhotos(prev => prev.map(p => 
      p.id === photoId ? { ...p, isSelected: !p.isSelected } : p
    ));
  }, [gallery]);

  const handleDownloadAll = () => {
    setIsDownloading(true);
    showSuccess('Menyiapkan file ZIP... Mohon tunggu.');
    setTimeout(() => {
      setIsDownloading(false);
      window.open(gallery.drive_url || '#', '_blank');
    }, 2000);
  };

  if (loading) return <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center"><Loader2 className="h-8 w-8 text-stone-800 animate-spin" /></div>;

  if (gallery?.isExpired) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center text-center p-6">
        <Clock className="h-16 w-16 text-red-900 mb-6" />
        <h1 className="text-2xl font-light text-stone-100 uppercase tracking-widest">Link Kadaluarsa</h1>
        <p className="text-stone-500 mt-4 max-w-md">Masa aktif galeri ini telah berakhir pada {format(new Date(gallery.expires_at), 'dd MMMM yyyy')}. Silakan hubungi admin.</p>
        <Link to="/"><Button variant="outline" className="mt-8 rounded-none border-stone-800 text-stone-400">Kembali ke Beranda</Button></Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-stone-200 font-light">
      <header className="sticky top-0 z-50 bg-[#0a0a0a]/90 backdrop-blur-xl border-b border-stone-900/50 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/gallery/login" className="text-stone-600 hover:text-stone-200"><ArrowLeft className="h-5 w-5" /></Link>
            <div>
              <h1 className="text-xs font-medium tracking-[0.2em] uppercase text-stone-100">{gallery?.client_name}</h1>
              <p className="text-[9px] text-stone-600 uppercase tracking-widest">{gallery?.event_name}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Button variant="ghost" onClick={handleDownloadAll} disabled={isDownloading} className="text-stone-400 hover:text-white text-[10px] uppercase tracking-widest">
              <Download className="mr-2 h-3 w-3" /> Download
            </Button>
            <Button onClick={() => {}} className="bg-stone-100 text-stone-900 rounded-none text-[10px] uppercase tracking-widest h-9">
              Simpan Pilihan ({selectedCount})
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6">
        <div className="flex items-center gap-2 mb-12 bg-stone-900/30 p-1 w-fit border border-stone-800">
          <button onClick={() => setViewMode('all')} className={cn("px-4 py-2 text-[10px] uppercase tracking-widest transition-all", viewMode === 'all' ? "bg-stone-100 text-stone-900" : "text-stone-500")}>Semua</button>
          <button onClick={() => setViewMode('selected')} className={cn("px-4 py-2 text-[10px] uppercase tracking-widest transition-all", viewMode === 'selected' ? "bg-stone-100 text-stone-900" : "text-stone-500")}>Terpilih ({selectedCount})</button>
          <button onClick={() => setViewMode('print')} className={cn("px-4 py-2 text-[10px] uppercase tracking-widest transition-all", viewMode === 'print' ? "bg-stone-100 text-stone-900" : "text-stone-500")}>Cetak ({printCount})</button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filteredPhotos.map((photo, index) => (
            <PhotoCard 
              key={photo.id} 
              photo={photo} 
              onSelect={toggleSelect}
              onNoteChange={() => {}}
              disabled={selectedCount >= gallery?.max_selection}
            />
          ))}
        </div>
      </main>

      {lightboxIndex !== null && (
        <PhotoLightbox 
          photo={filteredPhotos[lightboxIndex]}
          onClose={() => setLightboxIndex(null)}
          onNext={() => setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length)}
          onPrev={() => setLightboxIndex((lightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length)}
          onSelect={toggleSelect}
        />
      )}
    </div>
  );
};

export default ClientGallery;