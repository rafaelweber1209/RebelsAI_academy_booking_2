import React, { useState, useEffect } from 'react';
import { getBookings } from '../services/api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface Booking {
  id: string;
  name: string;
  email: string;
  date: string;
  status: string;
  message: string;
  trainers?: string[];
  intakes?: string[];
  notes?: string;
}

export function Dashboard() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const data = await getBookings();
      setBookings(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load bookings');
    } finally {
      setLoading(false);
    }
  };

  // Calculate statistics - handle multiple trainers per booking
  const trainerStats = bookings.reduce((acc: any, booking: any) => {
    const trainers = booking.trainers && booking.trainers.length > 0 ? booking.trainers : ['Unassigned'];
    trainers.forEach((trainer: string) => {
      if (!acc[trainer]) {
        acc[trainer] = { count: 0, statuses: {} };
      }
      acc[trainer].count += 1;
      acc[trainer].statuses[booking.status] = (acc[trainer].statuses[booking.status] || 0) + 1;
    });
    return acc;
  }, {});

  const statusStats = bookings.reduce((acc: any, booking: any) => {
    acc[booking.status] = (acc[booking.status] || 0) + 1;
    return acc;
  }, {});

  const totalClients = bookings.length;
  const avgClientsPerTrainer = Object.keys(trainerStats).length > 0 
    ? (totalClients / Object.keys(trainerStats).length).toFixed(1) 
    : 0;

  if (loading) {
    return (
      <div className="flex justify-center items-center h-96">
        <p className="text-lg text-gray-600">Loading dashboard...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
        <p className="text-red-800">Error: {error}</p>
        <button
          onClick={fetchBookings}
          className="mt-2 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Key Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="text-2xl font-bold text-blue-600">{totalClients}</div>
          <div className="text-gray-600">Total Clients</div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="text-2xl font-bold text-purple-600">{Object.keys(trainerStats).length}</div>
          <div className="text-gray-600">Total Trainers</div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="text-2xl font-bold text-green-600">{avgClientsPerTrainer}</div>
          <div className="text-gray-600">Avg Clients/Trainer</div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="text-2xl font-bold text-indigo-600">{statusStats['In progress'] || 0}</div>
          <div className="text-gray-600">In Progress</div>
        </div>
      </div>

      {/* Weekly Training Heatmap */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold mb-6 text-gray-900">Trainer Occupation Heatmap (Mon-Fri)</h2>
        
        {(() => {
          // Get all unique weeks
          const allWeeks = new Set<string>();
          const trainerWeeksMap: { [trainer: string]: { [week: string]: number } } = {};

          bookings.forEach((booking: any) => {
            if (!booking.date) return;
            
            const trainers = booking.trainers && booking.trainers.length > 0 ? booking.trainers : [];
            if (trainers.length === 0) return;
            
            const date = new Date(booking.date);
            const dayOfWeek = date.getDay();
            
            // Calculate Monday of this week
            const diffToMonday = (dayOfWeek === 0 ? -6 : 1 - dayOfWeek);
            const monday = new Date(date);
            monday.setDate(monday.getDate() + diffToMonday);
            monday.setHours(0, 0, 0, 0);
            
            const weekKey = monday.toISOString().split('T')[0];
            allWeeks.add(weekKey);

            // Add for each trainer assigned
            trainers.forEach((trainer: string) => {
              if (!trainerWeeksMap[trainer]) {
                trainerWeeksMap[trainer] = {};
              }
              trainerWeeksMap[trainer][weekKey] = 
                (trainerWeeksMap[trainer][weekKey] || 0) + 1;
            });
          });

          const sortedWeeks = Array.from(allWeeks).sort();
          const maxTrainings = Math.max(...Object.values(trainerWeeksMap).flatMap(w => Object.values(w)), 3);

          const getColor = (count: number) => {
            if (count === 0) return 'bg-gray-100 text-gray-400';
            if (count === 1) return 'bg-blue-100 text-blue-700';
            if (count === 2) return 'bg-blue-300 text-blue-900';
            if (count >= 3) return 'bg-blue-600 text-white font-bold';
            return 'bg-gray-100';
          };

          return (
            <div className="overflow-x-auto">
              <div className="inline-block min-w-full">
                {/* Header with weeks */}
                <div className="flex gap-2 mb-4">
                  <div className="w-32 flex-shrink-0 font-semibold text-gray-900">Trainer</div>
                  <div className="flex gap-2">
                    {sortedWeeks.map((week) => {
                      const startDate = new Date(week);
                      const endDate = new Date(week);
                      endDate.setDate(endDate.getDate() + 6); // Sunday (Monday + 6 days)
                      
                      const formatDate = (d: Date) => d.toLocaleDateString('en-US', { 
                        month: 'short', 
                        day: 'numeric' 
                      });
                      
                      return (
                        <div 
                          key={week} 
                          className="flex-shrink-0 w-24 text-center text-xs font-semibold text-gray-600"
                        >
                          <div>{formatDate(startDate)}</div>
                          <div className="text-gray-400">to</div>
                          <div>{formatDate(endDate)}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Trainer rows */}
                {Object.entries(trainerWeeksMap)
                  .sort((a, b) => {
                    const totalA = Object.values(a[1] as any).reduce((sum: number, val: any) => sum + val, 0);
                    const totalB = Object.values(b[1] as any).reduce((sum: number, val: any) => sum + val, 0);
                    return totalB - totalA;
                  })
                  .map(([trainer, weekData]) => (
                    <div key={trainer} className="flex gap-2 mb-3">
                      <div className="w-32 flex-shrink-0 font-semibold text-gray-900 py-2">
                        {trainer}
                      </div>
                      <div className="flex gap-2">
                        {sortedWeeks.map((week) => {
                          const count = weekData[week] || 0;
                          return (
                            <div
                              key={`${trainer}-${week}`}
                              className={`flex-shrink-0 w-24 h-16 rounded-lg flex items-center justify-center font-bold text-sm transition ${getColor(count)}`}
                              title={`${trainer}: ${count} training${count !== 1 ? 's' : ''}`}
                            >
                              {count > 0 ? count : '-'}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          );
        })()}

        {/* Legend */}
        <div className="mt-6 pt-6 border-t border-gray-200">
          <h3 className="text-sm font-semibold text-gray-900 mb-3">Legend:</h3>
          <div className="grid grid-cols-4 gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gray-100 rounded"></div>
              <span className="text-sm text-gray-600">0 trainings</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-100 rounded"></div>
              <span className="text-sm text-gray-600">1 training</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-300 rounded"></div>
              <span className="text-sm text-gray-600">2 trainings</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded"></div>
              <span className="text-sm text-white">3+ trainings</span>
            </div>
          </div>
        </div>
      </div>

      {/* Workload Chart */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold mb-6 text-gray-900">Trainer Workload Chart</h2>
        
        {(() => {
          // Prepare data for chart
          const chartData: any[] = [];
          const trainerTotals: { [trainer: string]: number } = {};

          bookings.forEach((booking: any) => {
            const trainers = booking.trainers && booking.trainers.length > 0 ? booking.trainers : [];
            trainers.forEach((trainer: string) => {
              trainerTotals[trainer] = (trainerTotals[trainer] || 0) + 1;
            });
          });

          Object.entries(trainerTotals)
            .sort((a, b) => (b[1] as number) - (a[1] as number))
            .forEach(([trainer, count]) => {
              chartData.push({
                name: trainer,
                trainings: count,
              });
            });

          return (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                  }}
                  formatter={(value) => [`${value} trainings`, 'Total']}
                />
                <Bar dataKey="trainings" fill="#2563eb" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          );
        })()}

        <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <p className="text-sm text-blue-900">
            <strong>💡 Insight:</strong> This shows the total trainings per trainer across all weeks. Use this to identify who needs more balance in their workload.
          </p>
        </div>
      </div>

      {/* Weekly Distribution Chart */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold mb-6 text-gray-900">Weekly Distribution Chart</h2>
        
        {(() => {
          // Prepare data for weekly chart
          const allWeeks = new Set<string>();
          const trainerWeeksMap: { [trainer: string]: { [week: string]: number } } = {};

          bookings.forEach((booking: any) => {
            if (!booking.date) return;
            
            const trainers = booking.trainers && booking.trainers.length > 0 ? booking.trainers : [];
            if (trainers.length === 0) return;
            
            const date = new Date(booking.date);
            const dayOfWeek = date.getDay();
            
            const diffToMonday = (dayOfWeek === 0 ? -6 : 1 - dayOfWeek);
            const monday = new Date(date);
            monday.setDate(monday.getDate() + diffToMonday);
            monday.setHours(0, 0, 0, 0);
            
            const weekKey = monday.toISOString().split('T')[0];
            allWeeks.add(weekKey);

            // Add for each trainer assigned
            trainers.forEach((trainer: string) => {
              if (!trainerWeeksMap[trainer]) {
                trainerWeeksMap[trainer] = {};
              }
              trainerWeeksMap[trainer][weekKey] = 
                (trainerWeeksMap[trainer][weekKey] || 0) + 1;
            });
          });

          const sortedWeeks = Array.from(allWeeks).sort();
          const chartData = sortedWeeks.map(week => {
            const startDate = new Date(week);
            const endDate = new Date(week);
            endDate.setDate(endDate.getDate() + 6); // Sunday (Monday + 6 days)
            
            const formatDate = (d: Date) => d.toLocaleDateString('en-US', { 
              month: 'short', 
              day: 'numeric' 
            });

            const dataPoint: any = {
              week: `${formatDate(startDate)} - ${formatDate(endDate)}`,
            };

            Object.keys(trainerWeeksMap).forEach(trainer => {
              dataPoint[trainer] = trainerWeeksMap[trainer][week] || 0;
            });

            return dataPoint;
          });

          const colors = ['#2563eb', '#7c3aed', '#ec4899', '#f59e0b', '#10b981', '#06b6d4', '#8b5cf6'];

          return (
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="week" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
                {Object.keys(trainerWeeksMap).map((trainer, idx) => (
                  <Bar key={trainer} dataKey={trainer} fill={colors[idx % colors.length]} radius={[4, 4, 0, 0]} />
                ))}
              </BarChart>
            </ResponsiveContainer>
          );
        })()}

        <div className="mt-6 p-4 bg-amber-50 rounded-lg border border-amber-200">
          <p className="text-sm text-amber-900">
            <strong>💡 Insight:</strong> This shows how trainings are distributed across weeks. Identify peak weeks and plan accordingly.
          </p>
        </div>
      </div>

      {/* Recent Bookings Table */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold mb-6 text-gray-900">All Bookings</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-gray-200">
              <tr>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Client</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Email</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Trainer</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Date</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr key={booking.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 text-gray-900">{booking.name}</td>
                  <td className="py-3 px-4 text-gray-600">{booking.email}</td>
                  <td className="py-3 px-4 text-gray-600">
                    {booking.trainers && booking.trainers.length > 0 
                      ? booking.trainers.join(', ') 
                      : 'Unassigned'}
                  </td>
                  <td className="py-3 px-4 text-gray-600">{new Date(booking.date).toLocaleDateString()}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        booking.status === 'Completed'
                          ? 'bg-green-100 text-green-800'
                          : booking.status === 'In progress'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {booking.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
