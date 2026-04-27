import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { ArrowLeft, Info, Loader2, Image as ImageIcon, CheckCircle, LayoutGrid } from 'lucide-react';
import { Button } from '@/components/ui/button';
import PhotoCard from '@/components/PhotoPick/PhotoCard';
import PhotoLightbox from '@/components/PhotoPick/PhotoLightbox';
import { showSuccess, showError } from '@/utils/toast';
import { Link, useParams } from 'react-router-dom';
import { photoPickService } from '@/services/photoPickService';
import { cn } from '@/lib/utils';

const ClientGallery = () => {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [gallery, setGallery] = useState<any>(null);
  const [photos, setPhotos] = useState<any[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [showSelectedOnly, setShowSelectedOnly] = useState(false);

  useEffect(() => {
    loadGallery();
  }, [id]);

  const loadGallery = async () => {
    try {
      const data = await photoPickService.getGallery(id!);
      setGallery(data);
      
      setPhotos(data.photos.map((p: any) => {
        const isDrive = p.url.includes('googleusercontent.com') || p.url.includes('drive.google.com');
        const thumbnailUrl = isDrive ? p.url.replace(/=s\d+$/, '=s400-rw') : p.url;
        const highResUrl = isDrive ? p.url.replace(/=s\d+$/, '=s1600-rw') : p.url;

        return {
          id: p.id,
          filename: p.filename,
          url: highResUrl,
          thumbnailUrl: thumbnailUrl,
          isSelected: p.is_selected,
          note: p.client_note || ''
        };
      }));
    } catch (err) {
      showError('Gagal memuat galeri.');
    } finally {
      setLoading(false);
    }
  };

  const maxSelection = gallery?.max_selection || 30;
  const selectedCount = photos.filter(p => p.isSelected).length;

  const filteredPhotos = useMemo(() => {
    return showSelectedOnly ? photos.filter(p => p.isSelected) : photos;
  }, [photos, showSelectedOnly]);

  const toggleSelect = useCallback((photoId: string) => {
    setPhotos(prev => {
      const photo = prev.find(p => p.id === photoId);
      const currentSelected = prev.filter(p => p.isSelected).length;
      
      if (!photo?.isSelected && currentSelected >= maxSelection) {
        showError(`Maksimal pemilihan adalah ${maxSelection} foto.`);
        return prev;
      }

      return prev.map(p => 
        p.id === photoId ? { ...p, isSelected: !p.isSelected } : p
      );
    });
  }, [maxSelection]);

  const handleNoteChange = useCallback((photoId: string, note: string) => {
    setPhotos(prev => prev.map(p => 
      p.id === photoId ? { ...p, note } : p
    ));
  }, []);

  const handleFinish = async () => {
    setSaving(true);
    try {
      const selections = photos.map(p => ({
        id: p.id,
        isSelected: p.isSelected,
        note: p.note
      }));
      await photoPickService.saveSelections(id!, selections);
      showSuccess('Pilihan Anda telah disimpan. Terima kasih!');
      loadGallery();
    } catch (err) {
      showError('Gagal menyimpan pilihan.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <Loader2 className="h-8 w-8 text-stone-800 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-stone-200 font-light selection:bg-stone-100 selection:text-stone-900">
      <header className="sticky top-0 z-50 bg-[#0a0a0a]/90 backdrop-blur-xl border-b border-stone-900/50 px-6 py-5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Link to="/gallery/login" className="text-stone-600 hover:text-stone-200 transition-colors">
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <div>
              <h1 className="text-sm font-medium tracking-[0.3em] uppercase text-stone-100">
                {gallery?.client_name || 'Client Gallery'}
              </h1>
              <p className="text-[9px] text-stone-600 uppercase tracking-[0.2em] mt-1">
                {gallery?.event_name} • {gallery?.status === 'pending' ? 'Menunggu Pilihan' : 'Selesai'}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-4 sm:gap-8">
            <div className="text-right hidden sm:block">
              <p className="text-[9px] uppercase tracking-widest text-stone-600 mb-0.5">Terpilih</p>
              <p className="text-xs font-medium tracking-widest">{selectedCount} / {maxSelection}</p>
            </div>
            <Button 
              onClick={handleFinish}
              disabled={selectedCount === 0 || saving || gallery?.status !== 'pending'}
              className="bg-stone-100 text-stone-900 hover:bg-white rounded-none px-6 sm:px-8 uppercase tracking-widest text-[10px] h-10 transition-all"
            >
              {saving ? <Loader2 className="h-3 w-3 animate-spin" /> : 'Simpan Pilihan'}
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6">
        <div className="mb-12 flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-stone-900/50 pb-8">
          <div className="space-y-2">
            <h2 className="text-3xl font-extralight tracking-tight text-stone-100">Koleksi Foto</h2>
            <p className="text-stone-500 text-sm">Silakan pilih foto terbaik Anda untuk diproses ke tahap editing.</p>
          </div>
          
          <div className="flex items-center gap-2 bg-stone-900/40 p-1 rounded-sm border border-stone-800">
            <button 
              onClick={() => setShowSelectedOnly(false)}
              className={cn(
                "flex items-center gap-2 px-4 py-2 text-[10px] uppercase tracking-widest transition-all",
                !showSelectedOnly ? "bg-stone-100 text-stone-900" : "text-stone-500 hover:text-stone-300"
              )}
            >
              <LayoutGrid className="h-3 w-3" /> Semua
            </button>
            <button 
              onClick={() => setShowSelectedOnly(true)}
              className={cn(
                "flex items-center gap-2 px-4 py-2 text-[10px] uppercase tracking-widest transition-all",
                showSelectedOnly ? "bg-stone-100 text-stone-900" : "text-stone-500 hover:text-stone-300"
              )}
            >
              <CheckCircle className="h-3 w-3" /> Terpilih ({selectedCount})
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {filteredPhotos.map((photo, index) => (
            <div key={photo.id} onDoubleClick={() => setLightboxIndex(index)}>
              <PhotoCard 
                photo={photo} 
                onSelect={toggleSelect}
                onNoteChange={handleNoteChange}
                disabled={selectedCount >= maxSelection || gallery?.status !== 'pending'}
              />
            </div>
          ))}
        </div>

        {filteredPhotos.length === 0 && (
          <div className="py-32 text-center space-y-4">
            <ImageIcon className="h-12 w-12 mx-auto text-stone-800" />
            <p className="text-stone-600 uppercase tracking-widest text-xs">
              {showSelectedOnly ? 'Belum ada foto yang Anda pilih.' : 'Belum ada foto di galeri ini.'}
            </p>
          </div>
        )}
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

      <footer className="mt-20 border-t border-stone-900/50 py-12 text-center">
        <p className="text-[9px] text-stone-700 uppercase tracking-[0.4em]">© 2024 Rupamakna Creative Studio</p>
      </footer>
    </div>
  );
};

export default ClientGallery;