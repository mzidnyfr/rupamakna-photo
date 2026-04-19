import { supabase } from '@/lib/supabase';
import { PhotoItem, Gallery } from '@/types/photoPick';

export const photoPickService = {
  // Mengambil detail galeri dan foto-fotonya
  async getGallery(galleryId: string) {
    const { data: gallery, error: gError } = await supabase
      .from('galleries')
      .select('*')
      .eq('id', galleryId)
      .single();

    if (gError) throw gError;

    const { data: photos, error: pError } = await supabase
      .from('photos')
      .select('*')
      .eq('gallery_id', galleryId)
      .order('filename', { ascending: true });

    if (pError) throw pError;

    return { ...gallery, photos } as Gallery;
  },

  // Menyimpan pilihan klien ke database
  async saveSelections(galleryId: string, selections: { id: string, isSelected: boolean, note: string }[]) {
    const updates = selections.map(s => ({
      id: s.id,
      is_selected: s.isSelected,
      client_note: s.note
    }));

    const { error } = await supabase
      .from('photos')
      .upsert(updates);

    if (error) throw error;

    // Update status galeri jika perlu
    await supabase
      .from('galleries')
      .update({ status: 'editing' })
      .eq('id', galleryId);
  },

  // Admin: Upload metadata massal
  async uploadMetadata(galleryId: string, photos: Omit<PhotoItem, 'id' | 'isSelected'>[]) {
    const data = photos.map(p => ({
      gallery_id: galleryId,
      filename: p.filename,
      url: p.url,
      is_selected: false
    }));

    const { error } = await supabase
      .from('photos')
      .insert(data);

    if (error) throw error;
  }
};