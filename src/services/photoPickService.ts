import { supabase } from '@/lib/supabase';
import { PhotoItem, Gallery } from '@/types/photoPick';

// Helper untuk mengecek apakah Supabase sudah terkonfigurasi dengan benar
const isSupabaseConfigured = () => {
  const url = import.meta.env.VITE_SUPABASE_URL;
  const key = import.meta.env.VITE_SUPABASE_ANON_KEY;
  return url && key && url !== 'https://placeholder-project.supabase.co';
};

// Mock data awal untuk LocalStorage jika Supabase belum terhubung
const INITIAL_MOCK_GALLERIES: Gallery[] = [
  {
    id: 'GAL-001',
    eventName: 'Wedding Day',
    clientName: 'Arya & Siti',
    status: 'pending',
    maxSelection: 30,
    password: 'ARYA2024',
    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    createdAt: new Date().toISOString(),
    photos: [
      { id: 'p1', filename: 'DSC_0001.jpg', url: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&auto=format&fit=crop&q=60', isSelected: false },
      { id: 'p2', filename: 'DSC_0002.jpg', url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&auto=format&fit=crop&q=60', isSelected: false },
      { id: 'p3', filename: 'DSC_0003.jpg', url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&auto=format&fit=crop&q=60', isSelected: false },
      { id: 'p4', filename: 'DSC_0004.jpg', url: 'https://images.unsplash.com/photo-1507504038482-76210374c270?w=800&auto=format&fit=crop&q=60', isSelected: false },
      { id: 'p5', filename: 'DSC_0005.jpg', url: 'https://images.unsplash.com/photo-1519225495810-7512c696505a?w=800&auto=format&fit=crop&q=60', isSelected: false },
      { id: 'p6', filename: 'DSC_0006.jpg', url: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&auto=format&fit=crop&q=60', isSelected: false },
    ]
  }
];

const getLocalGalleries = (): Gallery[] => {
  const data = localStorage.getItem('bf_galleries');
  if (!data) {
    localStorage.setItem('bf_galleries', JSON.stringify(INITIAL_MOCK_GALLERIES));
    return INITIAL_MOCK_GALLERIES;
  }
  return JSON.parse(data);
};

const saveLocalGalleries = (galleries: Gallery[]) => {
  localStorage.setItem('bf_galleries', JSON.stringify(galleries));
};

export const photoPickService = {
  async getGalleries() {
    if (isSupabaseConfigured()) {
      try {
        const { data, error } = await supabase
          .from('galleries')
          .select('*')
          .order('created_at', { ascending: false });
        
        if (!error) return data;
      } catch (e) {
        console.warn("Supabase error, falling back to LocalStorage", e);
      }
    }

    // Fallback ke LocalStorage
    const local = getLocalGalleries();
    return local.map(g => ({
      id: g.id,
      client_name: g.clientName,
      event_name: g.eventName,
      status: g.status,
      max_selection: g.maxSelection,
      password: g.password,
      expires_at: g.expiresAt,
      created_at: g.createdAt
    }));
  },

  async getGallery(galleryId: string) {
    if (isSupabaseConfigured()) {
      try {
        const { data: gallery, error: gError } = await supabase
          .from('galleries')
          .select('*')
          .eq('id', galleryId)
          .single();

        if (!gError) {
          const { data: photos, error: pError } = await supabase
            .from('photos')
            .select('*')
            .eq('gallery_id', galleryId)
            .order('filename', { ascending: true });

          if (!pError) {
            return {
              id: gallery.id,
              clientName: gallery.client_name,
              eventName: gallery.event_name,
              status: gallery.status,
              maxSelection: gallery.max_selection,
              password: gallery.password,
              expiresAt: gallery.expires_at,
              photos: photos.map((p: any) => ({
                id: p.id,
                filename: p.filename,
                url: p.url,
                isSelected: p.is_selected,
                note: p.client_note
              }))
            } as Gallery;
          }
        }
      } catch (e) {
        console.warn("Supabase error, falling back to LocalStorage", e);
      }
    }

    // Fallback ke LocalStorage
    const local = getLocalGalleries();
    const found = local.find(g => g.id === galleryId);
    if (!found) throw new Error('Gallery tidak ditemukan');
    return found;
  },

  async createGallery(galleryData: { client_name: string, event_name: string, max_selection: number, password?: string, expires_at?: string }) {
    if (isSupabaseConfigured()) {
      try {
        const { data, error } = await supabase
          .from('galleries')
          .insert([{
            client_name: galleryData.client_name,
            event_name: galleryData.event_name,
            max_selection: galleryData.max_selection,
            password: galleryData.password,
            expires_at: galleryData.expires_at,
            status: 'pending',
          }])
          .select()
          .single();

        if (!error) return data;
      } catch (e) {
        console.warn("Supabase error, falling back to LocalStorage", e);
      }
    }

    // Fallback ke LocalStorage
    const local = getLocalGalleries();
    const newId = `GAL-${Math.floor(1000 + Math.random() * 9000)}`;
    const newG: Gallery = {
      id: newId,
      clientName: galleryData.client_name,
      eventName: galleryData.event_name,
      status: 'pending',
      maxSelection: galleryData.max_selection,
      password: galleryData.password,
      expiresAt: galleryData.expires_at,
      createdAt: new Date().toISOString(),
      photos: [
        { id: 'p1', filename: 'DSC_0001.jpg', url: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&auto=format&fit=crop&q=60', isSelected: false },
        { id: 'p2', filename: 'DSC_0002.jpg', url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&auto=format&fit=crop&q=60', isSelected: false },
        { id: 'p3', filename: 'DSC_0003.jpg', url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&auto=format&fit=crop&q=60', isSelected: false },
      ]
    };
    local.push(newG);
    saveLocalGalleries(local);
    return {
      id: newG.id,
      client_name: newG.clientName,
      event_name: newG.eventName,
      status: newG.status,
      max_selection: newG.maxSelection
    };
  },

  async syncDrivePhotos(galleryId: string, drivePhotos: any[]) {
    if (isSupabaseConfigured()) {
      try {
        const inserts = drivePhotos.map(p => ({
          gallery_id: galleryId,
          filename: p.filename,
          url: p.url,
          is_selected: false,
          drive_id: p.driveId
        }));

        const { error } = await supabase.from('photos').insert(inserts);
        if (!error) return;
      } catch (e) {
        console.warn("Supabase error, falling back to LocalStorage", e);
      }
    }

    // Fallback ke LocalStorage
    const local = getLocalGalleries();
    const idx = local.findIndex(g => g.id === galleryId);
    if (idx !== -1) {
      const newPhotos = drivePhotos.map((p, i) => ({
        id: `drive-${Date.now()}-${i}`,
        filename: p.filename,
        url: p.url,
        isSelected: false,
        note: ''
      }));
      local[idx].photos = [...local[idx].photos, ...newPhotos];
      saveLocalGalleries(local);
    }
  },

  async uploadFiles(galleryId: string, files: File[]) {
    if (isSupabaseConfigured()) {
      try {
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

        await Promise.all(uploadPromises);
        return;
      } catch (e) {
        console.warn("Supabase error, falling back to LocalStorage", e);
      }
    }

    // Fallback ke LocalStorage
    const local = getLocalGalleries();
    const idx = local.findIndex(g => g.id === galleryId);
    if (idx !== -1) {
      const newPhotos = files.map((file, i) => ({
        id: `upload-${Date.now()}-${i}`,
        filename: file.name,
        url: URL.createObjectURL(file),
        isSelected: false,
        note: ''
      }));
      local[idx].photos = [...local[idx].photos, ...newPhotos];
      saveLocalGalleries(local);
    }
  },

  async saveSelections(galleryId: string, selections: { id: string, isSelected: boolean, note: string }[]) {
    if (isSupabaseConfigured()) {
      try {
        const updates = selections.map(s => ({
          id: s.id,
          is_selected: s.isSelected,
          client_note: s.note
        }));

        const { error } = await supabase.from('photos').upsert(updates);
        if (!error) {
          await supabase.from('galleries').update({ status: 'editing' }).eq('id', galleryId);
          return;
        }
      } catch (e) {
        console.warn("Supabase error, falling back to LocalStorage", e);
      }
    }

    // Fallback ke LocalStorage
    const local = getLocalGalleries();
    const idx = local.findIndex(g => g.id === galleryId);
    if (idx !== -1) {
      local[idx].status = 'editing';
      local[idx].photos = local[idx].photos.map(p => {
        const match = selections.find(s => s.id === p.id);
        if (match) {
          return {
            ...p,
            isSelected: match.isSelected,
            note: match.note
          };
        }
        return p;
      });
      saveLocalGalleries(local);
    }
  }
};