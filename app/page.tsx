import { prisma } from '../lib/prisma';
import BookingForm from './components/BookingForm';

export default async function HomePage() {
  const routes = await prisma.route.findMany({ orderBy: { departureTime: 'asc' } });
  const recentBookings = await prisma.booking.findMany({
    take: 5,
    orderBy: { createdAt: 'desc' },
    include: { route: true },
  });

  return (
    <main className="container">
      <section className="hero">
        <div>
          <p className="eyebrow">Bus Ticket Booking</p>
          <h1>Choose a route, enter your details, and reserve your seat.</h1>
          <p className="description">
            Browse routes across cities, then book a ticket instantly through the web app.
          </p>
        </div>
      </section>

      <section className="routes">
        <h2>Available Routes</h2>
        <div className="route-grid">
          {routes.map((route) => (
            <article key={route.id} className="route-card">
              <div className="route-meta">
                <span>{route.origin} → {route.destination}</span>
                <span>{route.duration}</span>
              </div>
              <p>{route.description}</p>
              <div className="route-details">
                <span>Departure: {new Date(route.departureTime).toLocaleString()}</span>
                <span>Price: ${route.price.toFixed(2)}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="booking-section">
        <BookingForm routes={routes} />
      </section>

      <section className="bookings">
        <h2>Recent Bookings</h2>
        <div className="booking-list">
          {recentBookings.length > 0 ? (
            recentBookings.map((booking) => (
              <div key={booking.id} className="booking-item">
                <strong>{booking.passengerName}</strong> reserved <strong>{booking.seats}</strong> seat(s) on <strong>{booking.route.origin} → {booking.route.destination}</strong>
                <span>{new Date(booking.createdAt).toLocaleString()}</span>
              </div>
            ))
          ) : (
            <p>No bookings yet. Be the first to reserve a seat!</p>
          )}
        </div>
      </section>
    </main>
  );
}
