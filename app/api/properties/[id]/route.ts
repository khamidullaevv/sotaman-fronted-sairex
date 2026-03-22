import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const propertyId = params.id;

    const property = await prisma.property.findUnique({
      where: { id: propertyId },
      include: {
        images: {
          orderBy: { order: 'asc' },
          select: {
            id: true,
            url: true,
            alt: true,
            order: true,
          },
        },
        reviews: {
          select: {
            id: true,
            rating: true,
            comment: true,
            createdAt: true,
            user: {
              select: {
                id: true,
                name: true,
                avatar: true,
              },
            },
          },
          take: 5,
          orderBy: { createdAt: 'desc' },
        },
        listings: {
          where: { property: { deletedAt: null } },
          select: {
            id: true,
            listingType: true,
            listingPrice: true,
            views: true,
            createdAt: true,
            user: {
              select: {
                id: true,
                name: true,
                phone: true,
              },
            },
          },
        },
      },
    });

    if (!property || property.deletedAt) {
      return NextResponse.json(
        { success: false, error: 'Property not found' },
        { status: 404 }
      );
    }

    // Calculate price per m²
    const pricePerSqm = Math.round(property.price / property.area);

    return NextResponse.json(
      {
        success: true,
        data: {
          ...property,
          pricePerSqm,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Get property error:', error);

    return NextResponse.json(
      { success: false, error: 'Failed to fetch property' },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}
