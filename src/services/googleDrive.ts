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
          fields: 'files(id, name, thumbnailLink)',
          key: GOOGLE_API_KEY,
        },
      }
    );

    if (!response.data.files) return [];

    return response.data.files.map((file: any) => {
      // Thumbnail untuk Grid (Ukuran 300px - Sangat Ringan & Terkompresi)
      const thumbnailUrl = file.thumbnailLink 
        ? file.thumbnailLink.replace(/=s\d+$/, '=s300-rw') // -rw untuk format WebP jika tersedia
        : `https://lh3.googleusercontent.com/d/${file.id}=s300-rw`;

      // High Res untuk Lightbox (Ukuran 1200px - Cukup tajam tapi tetap terkompresi)
      const highResUrl = file.thumbnailLink 
        ? file.thumbnailLink.replace(/=s\d+$/, '=s1200-rw') 
        : `https://lh3.googleusercontent.com/d/${file.id}=s1200-rw`;

      return {
        filename: file.name,
        url: highResUrl,
        thumbnailUrl: thumbnailUrl,
        driveId: file.id
      };
    });
  } catch (error) {
    console.error('Google Drive API Error:', error);
    throw error;
  }
};