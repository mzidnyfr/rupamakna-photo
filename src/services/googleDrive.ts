import axios from 'axios';

/**
 * Service untuk berinteraksi dengan Google Drive API.
 */
const GOOGLE_API_KEY = import.meta.env.VITE_GOOGLE_DRIVE_API_KEY || '';

export const fetchPhotosFromDrive = async (folderId: string) => {
  if (!GOOGLE_API_KEY) {
    console.error('Google API Key tidak ditemukan.');
    throw new Error('Konfigurasi API belum lengkap.');
  }

  try {
    const response = await axios.get(
      `https://www.googleapis.com/drive/v3/files`,
      {
        params: {
          q: `'${folderId}' in parents and mimeType contains 'image/' and trashed = false`,
          fields: 'files(id, name, thumbnailLink)',
          key: GOOGLE_API_KEY,
        },
      }
    );

    return response.data.files.map((file: any) => {
      // Menggunakan endpoint thumbnail dengan ukuran besar (w1000) agar gambar tajam tapi tetap ringan
      // Format ini jauh lebih stabil untuk pratinjau di browser dibanding link download langsung
      return {
        filename: file.name,
        url: `https://drive.google.com/thumbnail?id=${file.id}&sz=w1000`,
        driveId: file.id
      };
    });
  } catch (error) {
    console.error('Error fetching from Google Drive:', error);
    throw error;
  }
};