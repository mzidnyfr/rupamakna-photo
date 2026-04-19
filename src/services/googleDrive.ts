import axios from 'axios';

/**
 * Service untuk berinteraksi dengan Google Drive API.
 * Pastikan Anda sudah menambahkan VITE_GOOGLE_DRIVE_API_KEY di file .env Anda.
 */
const GOOGLE_API_KEY = import.meta.env.VITE_GOOGLE_DRIVE_API_KEY || '';

export const fetchPhotosFromDrive = async (folderId: string) => {
  if (!GOOGLE_API_KEY) {
    console.error('Google API Key tidak ditemukan. Pastikan VITE_GOOGLE_DRIVE_API_KEY sudah diatur.');
    throw new Error('Konfigurasi API belum lengkap.');
  }

  try {
    const response = await axios.get(
      `https://www.googleapis.com/drive/v3/files`,
      {
        params: {
          q: `'${folderId}' in parents and mimeType contains 'image/' and trashed = false`,
          fields: 'files(id, name, webContentLink, thumbnailLink)',
          key: GOOGLE_API_KEY,
        },
      }
    );

    // Mengonversi ID file menjadi URL pratinjau langsung
    return response.data.files.map((file: any) => ({
      filename: file.name,
      url: `https://lh3.googleusercontent.com/d/${file.id}`,
      driveId: file.id
    }));
  } catch (error) {
    console.error('Error fetching from Google Drive:', error);
    throw error;
  }
};