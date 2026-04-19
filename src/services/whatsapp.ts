import axios from 'axios';

/**
 * Sends a WhatsApp message using the Fonnte API.
 */
export const sendWhatsAppMessage = async (
  target: string, 
  message: string, 
  token: string
) => {
  try {
    const response = await axios.post(
      'https://api.fonnte.com/send',
      {
        target: target,
        message: message,
        // In a real scenario, you'd upload the PDF to a public URL first
        // url: 'https://your-storage.com/invoice.pdf' 
      },
      {
        headers: {
          Authorization: token,
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error('Error sending WhatsApp message:', error);
    throw error;
  }
};