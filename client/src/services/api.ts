import { BookingFormInput, BookingResponse } from '../schema';

// Use relative URL for development (Vite proxy) and full URL for production
const API_BASE_URL = (import.meta.env.VITE_API_URL as string | undefined) || '/api';

export async function submitBooking(booking: BookingFormInput): Promise<BookingResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/bookings`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(booking),
    });

    // Try to parse response as JSON
    let data: any;
    try {
      data = await response.json();
    } catch (parseError) {
      // Response is not JSON, create error message
      const responseText = await response.text();
      console.error('Failed to parse response as JSON:', responseText);
      throw new Error(`Server error: ${response.status} ${response.statusText}`);
    }

    // If response is not OK, throw error with the response data
    if (!response.ok) {
      const errorMessage = data?.error || data?.message || 'Failed to submit booking';
      throw new Error(errorMessage);
    }

    return data;
  } catch (error: any) {
    console.error('Error submitting booking:', error);
    // Re-throw with more user-friendly message if needed
    throw error;
  }
}

export async function getBookings() {
  try {
    const response = await fetch(`${API_BASE_URL}/bookings`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`Server error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    return data;
  } catch (error: any) {
    console.error('Error fetching bookings:', error);
    throw error;
  }
}
