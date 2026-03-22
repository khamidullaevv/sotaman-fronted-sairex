import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { propertyId } = body;

    if (!propertyId) {
      return NextResponse.json(
        { success: false, error: 'Property ID is required' },
        { status: 400 }
      );
    }

    // Get the property
    const property = await prisma.property.findUnique({
      where: { id: propertyId },
    });

    if (!property) {
      return NextResponse.json(
        { success: false, error: 'Property not found' },
        { status: 404 }
      );
    }

    // Get comparable properties in the same city
    const comparables = await prisma.property.findMany({
      where: {
        city: property.city,
        type: property.type,
        deletedAt: null,
        id: { not: propertyId },
      },
      select: {
        price: true,
        area: true,
        bedrooms: true,
        yearBuilt: true,
      },
      take: 50,
    });

    if (comparables.length === 0) {
      // Simple estimate based on property's own price
      return NextResponse.json(
        {
          success: true,
          data: {
            estimatedPrice: property.price,
            confidence: 0.5,
            reasoning: 'Estimate based on limited comparable data',
          },
        },
        { status: 200 }
      );
    }

    // Calculate average price per sqm
    const avgPricePerSqm =
      comparables.reduce((sum, p) => sum + p.price / p.area, 0) /
      comparables.length;

    // Estimate price
    let estimatedPrice = property.area * avgPricePerSqm;

    // Adjust for bedrooms
    const avgBedrooms =
      comparables.reduce((sum, p) => sum + p.bedrooms, 0) / comparables.length;
    if (property.bedrooms > avgBedrooms) {
      estimatedPrice *= 1 + (property.bedrooms - avgBedrooms) * 0.05;
    } else if (property.bedrooms < avgBedrooms) {
      estimatedPrice *= 1 - (avgBedrooms - property.bedrooms) * 0.05;
    }

    // Adjust for age
    const currentYear = new Date().getFullYear();
    const avgAge =
      comparables.reduce((sum, p) => sum + (p.yearBuilt ? currentYear - p.yearBuilt : 0), 0) /
      comparables.length;
    if (property.yearBuilt) {
      const propertyAge = currentYear - property.yearBuilt;
      if (propertyAge < avgAge) {
        estimatedPrice *= 1.05; // Newer properties worth more
      } else if (propertyAge > avgAge) {
        estimatedPrice *= 0.95; // Older properties worth less
      }
    }

    const confidence = Math.min(0.5 + comparables.length * 0.01, 0.9);

    return NextResponse.json(
      {
        success: true,
        data: {
          currentPrice: property.price,
          estimatedPrice: Math.round(estimatedPrice),
          confidence,
          pricePerSqm: Math.round(estimatedPrice / property.area),
          comparablesCount: comparables.length,
          reasoning: `Estimate based on ${comparables.length} comparable properties in ${property.city}`,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Price estimation error:', error);

    return NextResponse.json(
      { success: false, error: 'Failed to estimate price' },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}
