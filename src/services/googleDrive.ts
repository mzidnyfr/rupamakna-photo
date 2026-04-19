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
          // Mencari file gambar dalam folder yang tidak ada di sampah
          q: `'${folderId}' in parents and mimeType contains 'image/' and trashed = false`,
          fields: 'files(id, name, thumbnailLink)',
          key: GOOGLE_API_KEY,
        },
      }
    );

    if (!response.data.files) return [];

    return response.data.files.map((file: any) => {
      // thumbnailLink biasanya berakhiran =s220 (kecil). 
      // Kita ganti menjadi =s1000 agar gambar tajam untuk pratinjau.
      const highResUrl = file.thumbnailLink ? file.thumbnailLink.replace(/=s\d+$/, '=s1000') : '';
      
      return {
        filename: file.name,
        url: highResUrl,
        driveId: file.id
      };
    });
  } catch (error) {
    console.error('Google Drive API Error:', error);
    throw error;
  }
};