import axios from 'axios';

/**
 * Service untuk berinteraksi dengan Google Drive API.
 */
const GOOGLE_API_KEY = import.meta.env.VITE_GOOGLE_DRIVE_API_KEY || '';

export const fetchPhotosFromDrive = async (folderId: string) => {
  if (!GOOGLE_API_KEY) {
    throw new Error('API Key belum dikonfigurasi.');
  }

  try {
    const response = await axios.get(
      `https://www.googleapis.com/drive/v3/files`,
      {
        params: {
          q: `'${folderId}' in parents and mimeType contains 'image/' and trashed = false`,
          fields: 'files(id, name)',
          key: GOOGLE_API_KEY,
        },
      }
    );

    if (!response.data.files) return [];

    return response.data.files.map((file: any) => {
      /**
       * Menggunakan format lh3.googleusercontent.com/d/{ID}
       * Ini adalah cara paling stabil untuk menampilkan gambar Drive secara publik.
       */
      return {
        filename: file.name,
        url: `https://lh3.googleusercontent.com/d/${file.id}`,
        driveId: file.id
      };
    });
  } catch (error) {
    console.error('Google Drive API Error:', error);
    throw error;
  }
};