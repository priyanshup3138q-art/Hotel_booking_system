'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function HomePage() {
  // Real-time state management for filtering
  const [location, setLocation] = useState('');
  const [roomType, setRoomType] = useState('');

  // Sample data for Banaras and Haridwar hotels
  const allHotels = [
    {
      id: "1",
      name: "Ghat Palace",
      location: "Banaras",
      description: "Beautiful hotel near Dashashwamedh Ghat with Ganga view.",
      price: 2500,
      type: "AC"
    },
    {
      id: "2",
      name: "Kashi Heritage Inn",
      location: "Banaras",
      description: "Comfortable stay near Kashi Vishwanath Temple.",
      price: 1800,
      type: "NON_AC"
    },
    {
      id: "3",
      name: "Ganga Aarti Residency",
      location: "Haridwar",
      description: "Close to Har Ki Pauri, perfect for family stays.",
      price: 3000,
      type: "AC"
    }
  ];

  // Filtering logic based on user selection
  const filteredHotels = allHotels.filter(hotel => {
    const matchLocation = location === '' || hotel.location === location;
    const matchType = roomType === '' || hotel.type === roomType;
    return matchLocation && matchType;
  });

  // Booking action handler
  const handleBooking = (hotelName: string) => {
    alert(`🎉 Success! Your booking request for "${hotelName}" has been received. Transparency log updated.`);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <h1 className="text-xl font-bold text-indigo-600 tracking-tight">KashiHaridwar Stay</h1>
          <Link href="/login" className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium text-sm hover:bg-indigo-700 transition inline-block">
            Login
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Search & Filter Section */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase text-gray-500 mb-2">Location</label>
              <select 
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
              >
                <option value="">All Locations</option>
                <option value="Banaras">Banaras</option>
                <option value="Haridwar">Haridwar</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-gray-500 mb-2">Room Type</label>
              <select 
                value={roomType}
                onChange={(e) => setRoomType(e.target.value)}
                className="w-full bg-gray-50 border border-gray-300 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
              >
                <option value="">All Types</option>
                <option value="AC">AC</option>
                <option value="NON_AC">Non-AC</option>
              </select>
            </div>
            <div className="flex items-end">
              <button 
                onClick={() => { setLocation(''); setRoomType(''); }}
                className="w-full bg-gray-200 text-gray-700 h-[42px] rounded-lg font-medium text-sm hover:bg-gray-300 transition shadow-sm"
              >
                Reset Filters
              </button>
            </div>
          </div>
        </div>

        {/* Hotels Grid */}
        <h2 className="text-lg font-bold mb-6 text-gray-800">Available Hotels</h2>
        
        {/* Handle Empty State */}
        {filteredHotels.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl border border-gray-200 p-8 shadow-sm">
            <h3 className="text-md font-semibold text-gray-600 mb-1">No hotels found</h3>
            <p className="text-gray-400 text-sm">Try changing your location or filter preferences.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredHotels.map((hotel) => (
              <div key={hotel.id} className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition">
                <div className="p-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold uppercase tracking-wide px-2 py-1 bg-indigo-50 text-indigo-700 rounded">
                      {hotel.location}
                    </span>
                    <span className="text-xs font-semibold text-gray-500">
                      {hotel.type} Room
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-1">{hotel.name}</h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{hotel.description}</p>
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div>
                      <span className="text-xl font-extrabold text-gray-900">₹{hotel.price}</span>
                      <span className="text-gray-500 text-xs"> / night</span>
                    </div>
                    <button 
                      onClick={() => handleBooking(hotel.name)}
                      className="bg-gray-900 text-white px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-gray-800 transition"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
