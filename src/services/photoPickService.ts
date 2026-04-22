import { supabase } from '@/lib/supabase';
import { PhotoItem, Gallery } from '@/types/photoPick';

export const photoPickService = {
  async getGalleries() {
    const { data, error } = await supabase
      .from('galleries')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data;
  },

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

  async createGallery(galleryData: { client_name: string, event_name: string, max_selection: number }) {
    const { data, error } = await supabase
      .from('galleries')
      .insert([{
        ...galleryData,
        status: 'pending',
      }])
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async syncDrivePhotos(galleryId: string, drivePhotos: any[]) {
    const inserts = drivePhotos.map(p => ({
      gallery_id: galleryId,
      filename: p.filename,
      url: p.url,
      is_selected: false,
      drive_id: p.driveId
    }));

    const { error } = await supabase.from('photos').insert(inserts);
    if (error) throw error;
  },

  async uploadFiles(galleryId: string, files: File[]) {
    const uploadPromises = files.map(async (file) => {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random()}.${fileExt}`;
      const filePath = `${galleryId}/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('photos')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('photos')
        .getPublicUrl(filePath);

      const { error: dbError } = await supabase
        .from('photos')
        .insert({
          gallery_id: galleryId,
          filename: file.name,
          url: publicUrl,
          is_selected: false
        });

      if (dbError) throw dbError;
    });

    return Promise.all(uploadPromises);
  },

  async saveSelections(galleryId: string, selections: { id: string, isSelected: boolean, note: string }[]) {
    const updates = selections.map(s => ({
      id: s.id,
      is_selected: s.isSelected,
      client_note: s.note
    }));

    const { error } = await supabase.from('photos').upsert(updates);
    if (error) throw error;

    await supabase.from('galleries').update({ status: 'editing' }).eq('id', galleryId);
  }
};