'use client';

import { useState } from 'react';

type Route = {
  id: string;
  origin: string;
  destination: string;
  price: number;
};

export default function BookingForm({ routes }: { routes: Route[] }) {
  const [routeId, setRouteId] = useState(routes[0]?.id ?? '');
  const [passengerName, setPassengerName] = useState('');
  const [seats, setSeats] = useState(1);
  const [contactEmail, setContactEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('loading');
    setMessage('');

    const response = await fetch('/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ routeId, passengerName, seats, contactEmail }),
    });

    if (response.ok) {
      setStatus('success');
      setMessage('Booking created successfully. Check the route details and your email for confirmation.');
      setPassengerName('');
      setSeats(1);
      setContactEmail('');
    } else {
      const json = await response.json();
      setStatus('error');
      setMessage(json?.error || 'Unable to create booking. Please try again.');
    }
  }

  return (
    <div className="booking-form-card">
      <h2>Reserve Your Seat</h2>
      <form onSubmit={handleSubmit} className="form-grid">
        <label>
          Route
          <select value={routeId} onChange={(e) => setRouteId(e.target.value)} required>
            {routes.map((route) => (
              <option key={route.id} value={route.id}>
                {route.origin} → {route.destination} (${route.price.toFixed(2)})
              </option>
            ))}
          </select>
        </label>

        <label>
          Passenger Name
          <input
            value={passengerName}
            onChange={(e) => setPassengerName(e.target.value)}
            placeholder="Your name"
            required
          />
        </label>

        <label>
          Seats
          <input
            type="number"
            min={1}
            max={5}
            value={seats}
            onChange={(e) => setSeats(Number(e.target.value))}
            required
          />
        </label>

        <label>
          Contact Email
          <input
            type="email"
            value={contactEmail}
            onChange={(e) => setContactEmail(e.target.value)}
            placeholder="you@example.com"
            required
          />
        </label>

        <button type="submit" className="primary-button" disabled={status === 'loading'}>
          {status === 'loading' ? 'Booking...' : 'Book Ticket'}
        </button>
      </form>

      {message ? (
        <div className={`status-message ${status}`}>{message}</div>
      ) : null}
    </div>
  );
}
