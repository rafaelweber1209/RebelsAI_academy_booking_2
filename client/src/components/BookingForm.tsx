import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { BookingFormSchema, BookingFormInput } from '../schema';
import { submitBooking } from '../services/api';
import { useState } from 'react';

export function BookingForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<BookingFormInput>({
    resolver: zodResolver(BookingFormSchema),
  });

  const onSubmit = async (data: BookingFormInput) => {
    setIsSubmitting(true);
    setSuccessMessage('');
    setErrorMessage('');

    try {
      const response = await submitBooking(data);

      if (response.success) {
        setSuccessMessage('✅ Booking submitted successfully! We\'ll get back to you soon.');
        reset();
        setTimeout(() => setSuccessMessage(''), 5000);
      } else {
        setErrorMessage('❌ Booking submission failed. Please try again.');
      }
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? `❌ ${error.message}` : '❌ An error occurred. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-lg mx-auto">
      {successMessage && (
        <div className="mb-6 p-4 bg-green-900 border border-green-600 rounded-lg text-green-100">
          {successMessage}
        </div>
      )}

      {errorMessage && (
        <div className="mb-6 p-4 bg-red-900 border border-red-600 rounded-lg text-red-100">
          {errorMessage}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Name Field */}
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
            Full Name *
          </label>
          <input
            id="name"
            type="text"
            {...register('name')}
            className={`w-full px-4 py-2 bg-slate-800 border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition ${
              errors.name ? 'border-red-500' : 'border-gray-700'
            }`}
            placeholder="John Doe"
          />
          {errors.name && <p className="mt-1 text-sm text-red-400">{errors.name.message}</p>}
        </div>

        {/* Email Field */}
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
            Email Address *
          </label>
          <input
            id="email"
            type="email"
            {...register('email')}
            className={`w-full px-4 py-2 bg-slate-800 border rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition ${
              errors.email ? 'border-red-500' : 'border-gray-700'
            }`}
            placeholder="john@example.com"
          />
          {errors.email && <p className="mt-1 text-sm text-red-400">{errors.email.message}</p>}
        </div>

        {/* Date Field */}
        <div>
          <label htmlFor="preferredDate" className="block text-sm font-medium text-gray-300 mb-2">
            Preferred Training Date *
          </label>
          <input
            id="preferredDate"
            type="date"
            {...register('preferredDate')}
            className={`w-full px-4 py-2 bg-slate-800 border rounded-lg text-white focus:outline-none focus:border-red-500 transition ${
              errors.preferredDate ? 'border-red-500' : 'border-gray-700'
            }`}
          />
          {errors.preferredDate && (
            <p className="mt-1 text-sm text-red-400">{errors.preferredDate.message}</p>
          )}
        </div>

        {/* Message Field */}
        <div>
          <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
            Questions or Goals (Optional)
          </label>
          <textarea
            id="message"
            {...register('message')}
            rows={4}
            className="w-full px-4 py-2 bg-slate-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition resize-none"
            placeholder="Tell us about your fitness goals..."
          />
          {errors.message && <p className="mt-1 text-sm text-red-400">{errors.message.message}</p>}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full px-6 py-3 bg-red-600 hover:bg-red-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition flex items-center justify-center gap-2"
        >
          {isSubmitting ? (
            <>
              <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
              Submitting...
            </>
          ) : (
            'Book Training'
          )}
        </button>
      </form>

      <p className="mt-4 text-sm text-gray-400 text-center">
        * Required fields
      </p>
    </div>
  );
}
