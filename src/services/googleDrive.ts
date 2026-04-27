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
      // Thumbnail untuk Grid (Ukuran 400px - Ringan)
      const thumbnailUrl = file.thumbnailLink 
        ? file.thumbnailLink.replace(/=s\d+$/, '=s400') 
        : `https://lh3.googleusercontent.com/d/${file.id}=s400`;

      // High Res untuk Lightbox (Ukuran 1600px - Tajam)
      const highResUrl = file.thumbnailLink 
        ? file.thumbnailLink.replace(/=s\d+$/, '=s1600') 
        : `https://lh3.googleusercontent.com/d/${file.id}=s1600`;

      return {
        filename: file.name,
        url: highResUrl, // Tetap simpan original untuk DB
        thumbnailUrl: thumbnailUrl,
        driveId: file.id
      };
    });
  } catch (error) {
    console.error('Google Drive API Error:', error);
    throw error;
  }
};