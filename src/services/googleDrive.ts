import axios from 'axios';

/**
 * Service untuk berinteraksi dengan Google Drive API.
 * Catatan: Folder harus diatur ke 'Anyone with the link can view' agar bisa diakses tanpa OAuth individual klien.
 */
export const fetchPhotosFromDrive = async (folderId: string, apiKey: string) => {
  try {
    // Memanggil API Google Drive untuk list file dalam folder
    const response = await axios.get(
      `https://www.googleapis.com/drive/v3/files`,
      {
        params: {
          q: `'${folderId}' in parents and mimeType contains 'image/' and trashed = false`,
          fields: 'files(id, name, webContentLink, thumbnailLink)',
          key: apiKey,
        },
      }
    );

    // Mengonversi ID file menjadi URL pratinjau langsung (direct link)
    // Format: https://lh3.googleusercontent.com/d/[FILE_ID]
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