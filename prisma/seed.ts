import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const routes = [
    {
      origin: 'New York',
      destination: 'Boston',
      departureTime: new Date('2026-07-01T08:00:00Z'),
      duration: '4h 15m',
      price: 44.99,
      description: 'Comfortable express bus with free Wi-Fi and onboard restroom.',
    },
    {
      origin: 'Los Angeles',
      destination: 'San Diego',
      departureTime: new Date('2026-07-02T09:30:00Z'),
      duration: '2h 45m',
      price: 39.99,
      description: 'Fast coastal route with scenic views and power outlets.',
    },
    {
      origin: 'Chicago',
      destination: 'Detroit',
      departureTime: new Date('2026-07-03T07:00:00Z'),
      duration: '5h 10m',
      price: 49.99,
      description: 'Reliable daily service with extra legroom seats.',
    },
  ];

  await prisma.route.deleteMany();
  await prisma.booking.deleteMany();
  await prisma.route.createMany({ data: routes });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
