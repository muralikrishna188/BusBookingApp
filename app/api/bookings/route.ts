import { NextResponse } from 'next/server';
import { prisma } from '../../../lib/prisma';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { routeId, passengerName, seats, contactEmail } = body;

    if (!routeId || !passengerName || !contactEmail || !seats) {
      return NextResponse.json({ error: 'Missing required booking fields.' }, { status: 400 });
    }

    const route = await prisma.route.findUnique({ where: { id: routeId } });
    if (!route) {
      return NextResponse.json({ error: 'Selected route not found.' }, { status: 404 });
    }

    const booking = await prisma.booking.create({
      data: {
        routeId,
        passengerName,
        contactEmail,
        seats: Number(seats),
      },
    });

    return NextResponse.json({ booking });
  } catch (error) {
    return NextResponse.json({ error: 'Unable to process booking.' }, { status: 500 });
  }
}
