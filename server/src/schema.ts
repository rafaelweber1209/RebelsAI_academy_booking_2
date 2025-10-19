import { z } from 'zod';

export const BookingFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  preferredDate: z.string().refine((date) => !isNaN(Date.parse(date)), 'Invalid date format'),
  message: z.string().max(500, 'Message must be 500 characters or less').optional().default(''),
  assignedTrainer: z.union([z.string(), z.array(z.string())]).optional().default(''),
  assignedIntake: z.union([z.string(), z.array(z.string())]).optional().default(''),
  notes: z.string().max(1000, 'Notes must be 1000 characters or less').optional().default(''),
  statusValue: z.string().optional().default('Not started'),
});

export type BookingFormInput = z.infer<typeof BookingFormSchema>;

export const BookingResponseSchema = z.object({
  success: z.boolean(),
  message: z.string(),
  id: z.string().optional(),
  error: z.string().optional(),
  details: z.array(z.object({
    path: z.array(z.string()),
    message: z.string(),
  })).optional(),
});

export type BookingResponse = z.infer<typeof BookingResponseSchema>;

export const BookingDataSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string(),
  date: z.string(),
  status: z.string(),
  message: z.string().optional(),
  trainers: z.array(z.string()).optional(),
  intakes: z.array(z.string()).optional(),
  createdAt: z.string(),
});

export type BookingData = z.infer<typeof BookingDataSchema>;

export const AdminBookingsResponseSchema = z.object({
  count: z.number(),
  bookings: z.array(BookingDataSchema),
});

export type AdminBookingsResponse = z.infer<typeof AdminBookingsResponseSchema>;
