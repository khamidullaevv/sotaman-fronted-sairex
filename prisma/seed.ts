import { PrismaClient, UserRole, PropertyType, PropertyStatus, ListingType } from '@prisma/client';
import { hashPassword } from '../lib/password';

const prisma = new PrismaClient();

const CITIES = [
  'Moscow',
  'Saint Petersburg',
  'Yekaterinburg',
  'Novosibirsk',
  'Kazan',
];
const REGIONS = [
  'Central',
  'North',
  'South',
  'East',
  'West',
];
const AMENITIES = [
  'Parking',
  'Gym',
  'Pool',
  'Security',
  'Concierge',
  'Garden',
  'Balcony',
  'Kitchen',
  'Furnished',
  'Pet-friendly',
];

async function main() {
  console.log('🌱 Starting database seeding...');

  // Clear existing data
  await prisma.message.deleteMany();
  await prisma.viewingRequest.deleteMany();
  await prisma.review.deleteMany();
  await prisma.favorite.deleteMany();
  await prisma.image.deleteMany();
  await prisma.listing.deleteMany();
  await prisma.property.deleteMany();
  await prisma.agent.deleteMany();
  await prisma.user.deleteMany();

  // Create test users
  const adminUser = await prisma.user.create({
    data: {
      email: 'admin@sotaman.com',
      name: 'Admin User',
      password: await hashPassword('admin123'),
      role: UserRole.ADMIN,
    },
  });

  const sellerUser = await prisma.user.create({
    data: {
      email: 'seller@sotaman.com',
      name: 'John Seller',
      password: await hashPassword('seller123'),
      role: UserRole.SELLER,
    },
  });

  const agentUser = await prisma.user.create({
    data: {
      email: 'agent@sotaman.com',
      name: 'Jane Agent',
      password: await hashPassword('agent123'),
      role: UserRole.AGENT,
    },
  });

  // Create regular users
  const regularUsers = await Promise.all(
    Array.from({ length: 5 }).map((_, i) =>
      prisma.user.create({
        data: {
          email: `user${i + 1}@sotaman.com`,
          name: `User ${i + 1}`,
          password: await hashPassword('user123'),
          role: UserRole.USER,
        },
      })
    )
  );

  // Create agent profile
  const agent = await prisma.agent.create({
    data: {
      userId: agentUser.id,
      companyName: 'Premium Realty',
      license: 'LIC-2024-001',
      specialization: 'Luxury Properties',
      rating: 4.8,
      totalDeals: 45,
    },
  });

  console.log('✅ Users and agents created');

  // Create properties
  const properties = [];
  for (let i = 0; i < 150; i++) {
    const property = await prisma.property.create({
      data: {
        title: `${['Luxury Apartment', 'Modern House', 'Scenic Villa', 'Commercial Space', 'Land Plot'][Math.floor(Math.random() * 5)]} in ${CITIES[Math.floor(Math.random() * CITIES.length)]}`,
        description: `Beautiful property with excellent location and modern amenities. Perfect for ${['investment', 'living', 'business'][Math.floor(Math.random() * 3)]}.`,
        price: Math.floor(Math.random() * 5000000) + 500000,
        type: Object.values(PropertyType)[Math.floor(Math.random() * 6)] as PropertyType,
        status: Object.values(PropertyStatus)[Math.floor(Math.random() * 5)] as PropertyStatus,
        bedrooms: Math.floor(Math.random() * 5) + 1,
        bathrooms: Math.floor(Math.random() * 4) + 1,
        area: Math.floor(Math.random() * 300) + 50,
        yearBuilt: Math.floor(Math.random() * 25) + 2000,
        address: `${Math.floor(Math.random() * 999) + 1} Main Street`,
        city: CITIES[Math.floor(Math.random() * CITIES.length)],
        region: REGIONS[Math.floor(Math.random() * REGIONS.length)],
        zipCode: `${Math.floor(Math.random() * 900000) + 100000}`,
        latitude: 55.7558 + (Math.random() - 0.5) * 2,
        longitude: 37.6173 + (Math.random() - 0.5) * 2,
        amenities: AMENITIES.slice(0, Math.floor(Math.random() * 6) + 3),
      },
    });
    properties.push(property);
  }

  console.log('✅ Properties created');

  // Create listings
  for (const property of properties.slice(0, 100)) {
    await prisma.listing.create({
      data: {
        propertyId: property.id,
        userId: sellerUser.id,
        agentId: Math.random() > 0.7 ? agent.id : undefined,
        listingType: Object.values(ListingType)[Math.floor(Math.random() * 3)] as ListingType,
        listingPrice: property.price,
        isPremium: Math.random() > 0.8,
        views: Math.floor(Math.random() * 1000),
      },
    });
  }

  console.log('✅ Listings created');

  // Create reviews
  for (let i = 0; i < 50; i++) {
    await prisma.review.create({
      data: {
        propertyId: properties[i % properties.length].id,
        userId: regularUsers[i % regularUsers.length].id,
        rating: Math.floor(Math.random() * 5) + 1,
        comment: `Great property! ${['Highly recommended', 'Good location', 'Excellent condition', 'Perfect for families'][Math.floor(Math.random() * 4)]}.`,
      },
    });
  }

  console.log('✅ Reviews created');

  // Create some favorites
  for (let i = 0; i < 30; i++) {
    await prisma.favorite.create({
      data: {
        userId: regularUsers[i % regularUsers.length].id,
        propertyId: properties[i % properties.length].id,
      },
    });
  }

  console.log('✅ Favorites created');

  // Create viewing requests
  for (let i = 0; i < 20; i++) {
    await prisma.viewingRequest.create({
      data: {
        propertyId: properties[i % properties.length].id,
        userId: regularUsers[i % regularUsers.length].id,
        requestedDate: new Date(Date.now() + Math.random() * 30 * 24 * 60 * 60 * 1000),
        notes: `Interested in viewing this property. ${['Available weekends', 'Preferred morning times', 'Can arrange any time'][Math.floor(Math.random() * 3)]}.`,
      },
    });
  }

  console.log('✅ Viewing requests created');

  console.log('🎉 Database seeding completed!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
