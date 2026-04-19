import axios from 'axios';

/**
 * Service to handle Google Calendar event creation.
 * In a production environment, this would use OAuth2 tokens stored in Supabase.
 */
export const createCalendarEvent = async (booking: any, accessToken: string) => {
  const event = {
    summary: `${booking.eventType} - ${booking.clientName}`,
    description: `Booking for ${booking.clientName}. Contact: ${booking.clientPhone}`,
    start: {
      dateTime: new Date(booking.eventDate).toISOString(),
      timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    },
    end: {
      dateTime: new Date(new Date(booking.eventDate).getTime() + 3600000).toISOString(), // 1 hour duration
      timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    },
  };

  try {
    const response = await axios.post(
      'https://www.googleapis.com/calendar/v3/calendars/primary/events',
      event,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error('Error creating Google Calendar event:', error);
    throw error;
  }
};