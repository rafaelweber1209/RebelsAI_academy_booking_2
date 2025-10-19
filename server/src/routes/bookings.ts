import { Router, Response } from 'express';
import { BookingFormSchema } from '../schema';
import { createBooking, getBookings } from '../services/notion';
import { authMiddleware, AuthRequest } from '../middleware/auth';

const router = Router();

// POST /api/bookings - Customer booking submission
router.post('/bookings', async (req: AuthRequest, res: Response) => {
  try {
    const validatedData = BookingFormSchema.parse(req.body);

    const result = await createBooking(validatedData);

    res.status(201).json({
      success: true,
      message: 'Booking submitted successfully!',
      id: result.id,
    });
  } catch (error: any) {
    if (error.issues) {
      return res.status(400).json({
        error: 'Validation failed',
        details: error.issues.map((issue: any) => ({
          path: issue.path,
          message: issue.message,
        })),
      });
    }

    console.error('Error creating booking:', error);
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Failed to create booking',
    });
  }
});

// GET /api/bookings - Fetch all bookings for dashboard (public)
router.get('/bookings', async (req: AuthRequest, res: Response) => {
  try {
    const bookings = await getBookings();

    res.status(200).json(bookings);
  } catch (error) {
    console.error('Error fetching bookings:', error);
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Failed to fetch bookings',
    });
  }
});

// GET /api/admin/bookings - Fetch all bookings (protected)
router.get('/admin/bookings', authMiddleware, async (req: AuthRequest, res: Response) => {
  try {
    const bookings = await getBookings();

    res.status(200).json({
      count: bookings.length,
      bookings: bookings,
    });
  } catch (error) {
    console.error('Error fetching bookings:', error);
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Failed to fetch bookings',
    });
  }
});

export default router;
