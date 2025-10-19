import { Client } from '@notionhq/client';
import { BookingFormInput } from '../schema';

const notion = new Client({
  auth: process.env.NOTION_API_KEY,
});

const databaseId = process.env.NOTION_DATABASE_ID;

export async function createBooking(booking: BookingFormInput) {
  if (!databaseId) {
    throw new Error('NOTION_DATABASE_ID not set');
  }

  try {
    const page = await notion.pages.create({
      parent: {
        database_id: databaseId,
      },
      properties: {
        Name: {
          title: [
            {
              text: {
                content: booking.name,
              },
            },
          ],
        },
        Email: {
          email: booking.email,
        },
        'Preferred Date': {
          date: {
            start: booking.preferredDate,
          },
        },
        Message: {
          rich_text: [
            {
              text: {
                content: booking.message || '',
              },
            },
          ],
        },
        Status: {
          select: {
            name: booking.statusValue || 'Not started',
          },
        },
        'Assigned Trainer': {
          multi_select: booking.assignedTrainer 
            ? (Array.isArray(booking.assignedTrainer) 
              ? booking.assignedTrainer.map(t => ({ name: t }))
              : [{ name: booking.assignedTrainer }])
            : [],
        },
        'Assigned Intake': {
          multi_select: booking.assignedIntake
            ? (Array.isArray(booking.assignedIntake)
              ? booking.assignedIntake.map(t => ({ name: t }))
              : [{ name: booking.assignedIntake }])
            : [],
        },
        Notes: {
          rich_text: [
            {
              text: {
                content: booking.notes || '',
              },
            },
          ],
        },
      },
    });

    return {
      id: page.id,
      success: true,
    };
  } catch (error) {
    console.error('Error creating booking in Notion:', error);
    throw error;
  }
}

export async function getBookings() {
  if (!databaseId) {
    throw new Error('NOTION_DATABASE_ID not set');
  }

  try {
    const response = await notion.databases.query({
      database_id: databaseId,
    });

    return response.results.map((page: any) => {
      const props = page.properties;
      return {
        id: page.id,
        name: props.Name?.title?.[0]?.text?.content || '',
        email: props.Email?.email || '',
        date: props['Preferred Date']?.date?.start || '',
        status: props.Status?.select?.name || 'Not started',
        message: props.Message?.rich_text?.[0]?.text?.content || '',
        trainers: props['Assigned Trainer']?.multi_select?.map((t: any) => t.name) || [],
        intakes: props['Assigned Intake']?.multi_select?.map((t: any) => t.name) || [],
        notes: props.Notes?.rich_text?.[0]?.text?.content || '',
        createdAt: page.created_time,
      };
    });
  } catch (error) {
    console.error('Error fetching bookings from Notion:', error);
    throw error;
  }
}

export async function checkConnection() {
  try {
    const response = await notion.databases.retrieve({
      database_id: databaseId || '',
    });
    return {
      connected: true,
      database: (response as any).title?.[0]?.plain_text || 'Training Bookings',
    };
  } catch (error) {
    console.error('Error connecting to Notion:', error);
    return {
      connected: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}
