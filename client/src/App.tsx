import React, { useState } from 'react';
import { BookingForm } from './components/BookingForm';
import { Dashboard } from './components/Dashboard';

export function App() {
  const [currentPage, setCurrentPage] = useState<'booking' | 'dashboard'>('booking');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Rebels Academy Platform</h1>
              <p className="text-gray-600 mt-2">Training booking system</p>
            </div>
            <nav className="flex gap-4">
              <button
                onClick={() => setCurrentPage('booking')}
                className={`px-4 py-2 rounded-lg font-semibold transition ${
                  currentPage === 'booking'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                }`}
              >
                📝 Book Training
              </button>
              <button
                onClick={() => setCurrentPage('dashboard')}
                className={`px-4 py-2 rounded-lg font-semibold transition ${
                  currentPage === 'dashboard'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                }`}
              >
                📊 Dashboard
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {currentPage === 'booking' ? (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Book a Training Session</h2>
            <BookingForm />
          </div>
        ) : (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Training Dashboard</h2>
            <Dashboard />
          </div>
        )}
      </main>
    </div>
  );
}
