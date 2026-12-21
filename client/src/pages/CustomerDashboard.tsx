import React, { useState, useEffect } from 'react';

function CustomerDashboard() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch bookings from backend
    fetch('/api/bookings')
      .then(res => res.json())
      .then(data => {
        setBookings(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching bookings:', err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-5xl font-bold text-primary">
            Customer Dashboard
          </h1>
          <div className="flex gap-4">
            <button
              className="bg-primary text-white px-6 py-3 rounded-lg"
            >
              New Booking
            </button>
            <button
              className="bg-gray-200 text-gray-800 px-6 py-3 rounded-lg"
            >
              View All
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Today's Appointments Card */}
          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-xl font-medium text-primary mb-4">Today's Appointments</h3>
            <p className="text-gray-500">No appointments scheduled for today</p>
          </div>

          {/* Upcoming Bookings Card */}
          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-xl font-medium text-primary mb-4">Upcoming Bookings</h3>
            <p className="text-gray-500">No upcoming bookings</p>
          </div>

          {/* Service History Card */}
          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-xl font-medium text-primary mb-4">Service History</h3>
            <p className="text-gray-500">No service history found</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CustomerDashboard;