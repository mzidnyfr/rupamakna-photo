import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { ArrowLeft, Loader2, Image as ImageIcon, CheckCircle, LayoutGrid, Download, Printer, Lock, Clock, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import PhotoCard from '@/components/PhotoPick/PhotoCard';
import PhotoLightbox from '@/components/PhotoPick/PhotoLightbox';
import { showSuccess, showError } from '@/utils/toast';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { photoPickService } from '@/services/photoPickService';
import { cn } from '@/lib/utils';
import { isAfter, format } from 'date-fns';

const ClientGallery = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [gallery, setGallery] = useState<any>(null);
  const [photos, setPhotos] = useState<any[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [viewMode, setViewMode] = useState<'all' | 'selected'>('all');
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    loadGallery();
  }, [id]);

  const loadGallery = async () => {
    try {
      const data = await photoPickService.getGallery(id!);
      setGallery(data);
      
      // Cek Expiry
      if (data.expiresAt && isAfter(new Date(), new Date(data.expiresAt))) {
        setGallery({ ...data, isExpired: true });
      }

      setPhotos(data.photos.map((p: any) => ({
        id: p.id,
        filename: p.filename,
        url: p.url,
        thumbnailUrl: p.url.includes('google') ? p.url.replace(/=s\d+$/, '=s400-rw') : p.url,
        isSelected: p.isSelected,
        note: p.note || ''
      })));
    } catch (err) {
      showError('Gagal memuat galeri.');
    } finally {
      setLoading(false);
    }
  };

  const selectedCount = photos.filter(p => p.isSelected).length;

  const filteredPhotos = useMemo(() => {
    if (viewMode === 'selected') return photos.filter(p => p.isSelected);
    return photos;
  }, [photos, viewMode]);

  const toggleSelect = useCallback((photoId: string) => {
    if (gallery?.isExpired) return;
    
    setPhotos(prev => {
      const target = prev.find(p => p.id === photoId);
      if (!target) return prev;

      // Jika mau memilih baru tapi sudah melebihi limit
      if (!target.isSelected && prev.filter(p => p.isSelected).length >= (gallery?.maxSelection || 30)) {
        showError(`Batas maksimal pemilihan adalah ${gallery?.maxSelection} foto.`);
        return prev;
      }

      return prev.map(p => 
        p.id === photoId ? { ...p, isSelected: !p.isSelected } : p
      );
    });
  }, [gallery]);

  const handleNoteChange = useCallback((photoId: string, note: string) => {
    setPhotos(prev => prev.map(p => 
      p.id === photoId ? { ...p, note } : p
    ));
  }, []);

  const handleSaveSelections = async () => {
    if (selectedCount === 0) {
      showError('Silakan pilih minimal 1 foto terlebih dahulu.');
      return;
    }

    setSaving(true);
    try {
      const selections = photos.map(p => ({
        id: p.id,
        isSelected: p.isSelected,
        note: p.note
      }));
      await photoPickService.saveSelections(id!, selections);
      showSuccess('Pilihan foto Anda berhasil disimpan!');
    } catch (err) {
      showError('Gagal menyimpan pilihan.');
    } finally {
      setSaving(false);
    }
  };

  const handleDownloadAll = () => {
    setIsDownloading(true);
    showSuccess('Menyiapkan file ZIP... Mohon tunggu.');
    setTimeout(() => {
      setIsDownloading(false);
      window.open(gallery?.drive_url || 'https://drive.google.com', '_blank');
    }, 2000);
  };

  if (loading) return <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center"><Loader2 className="h-8 w-8 text-stone-800 animate-spin" /></div>;

  if (gallery?.isExpired) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center text-center p-6">
        <Clock className="h-16 w-16 text-red-900 mb-6" />
        <h1 className="text-2xl font-light text-stone-100 uppercase tracking-widest">Link Kadaluarsa</h1>
        <p className="text-stone-500 mt-4 max-w-md">Masa aktif galeri ini telah berakhir pada {format(new Date(gallery.expiresAt), 'dd MMMM yyyy')}. Silakan hubungi admin.</p>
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
              <h1 className="text-xs font-medium tracking-[0.2em] uppercase text-stone-100">{gallery?.clientName}</h1>
              <p className="text-[9px] text-stone-600 uppercase tracking-widest">{gallery?.eventName}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Button variant="ghost" onClick={handleDownloadAll} disabled={isDownloading} className="text-stone-400 hover:text-white text-[10px] uppercase tracking-widest">
              <Download className="mr-2 h-3 w-3" /> Download All
            </Button>
            <Button 
              onClick={handleSaveSelections} 
              disabled={saving}
              className="bg-stone-100 text-stone-900 hover:bg-white rounded-none text-[10px] uppercase tracking-widest h-9 font-bold"
            >
              {saving ? <Loader2 className="h-3 w-3 animate-spin mr-2" /> : null}
              Simpan Pilihan ({selectedCount}/{gallery?.maxSelection})
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2 bg-stone-900/30 p-1 border border-stone-800">
            <button onClick={() => setViewMode('all')} className={cn("px-4 py-2 text-[10px] uppercase tracking-widest transition-all", viewMode === 'all' ? "bg-stone-100 text-stone-900" : "text-stone-500")}>Semua Foto</button>
            <button onClick={() => setViewMode('selected')} className={cn("px-4 py-2 text-[10px] uppercase tracking-widest transition-all", viewMode === 'selected' ? "bg-stone-100 text-stone-900" : "text-stone-500")}>Terpilih ({selectedCount})</button>
          </div>
          <p className="text-xs text-stone-500">Pilih maksimal {gallery?.maxSelection} foto terbaik Anda untuk proses editing.</p>
        </div>

        {filteredPhotos.length === 0 ? (
          <div className="py-24 text-center border border-dashed border-stone-900 rounded-lg">
            <ImageIcon className="h-12 w-12 text-stone-800 mx-auto mb-4" />
            <p className="text-stone-500 text-sm">Tidak ada foto untuk ditampilkan.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {filteredPhotos.map((photo, index) => (
              <div key={photo.id} className="relative">
                <PhotoCard 
                  photo={photo} 
                  onSelect={toggleSelect}
                  onNoteChange={handleNoteChange}
                  disabled={selectedCount >= (gallery?.maxSelection || 30)}
                />
                <button 
                  onClick={() => setLightboxIndex(photos.findIndex(p => p.id === photo.id))}
                  className="absolute top-4 left-4 bg-black/60 hover:bg-black/80 text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10"
                  title="Perbesar"
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </main>

      {lightboxIndex !== null && (
        <PhotoLightbox 
          photo={photos[lightboxIndex]}
          onClose={() => setLightboxIndex(null)}
          onNext={() => setLightboxIndex((lightboxIndex + 1) % photos.length)}
          onPrev={() => setLightboxIndex((lightboxIndex - 1 + photos.length) % photos.length)}
          onSelect={toggleSelect}
        />
      )}
    </div>
  );
};

export default ClientGallery;