import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { withAuth, AuthenticatedRequest } from '@/app/api/middleware';

const prisma = new PrismaClient();

async function postFavoriteHandler(
  req: AuthenticatedRequest,
  { params }: { params: { propertyId: string } }
) {
  if (!req.user) {
    return NextResponse.json(
      { success: false, error: 'Unauthorized' },
      { status: 401 }
    );
  }

  try {
    const propertyId = params.propertyId;

    // Check if property exists
    const property = await prisma.property.findUnique({
      where: { id: propertyId },
    });

    if (!property) {
      return NextResponse.json(
        { success: false, error: 'Property not found' },
        { status: 404 }
      );
    }

    // Check if already favorited
    const existing = await prisma.favorite.findUnique({
      where: {
        userId_propertyId: {
          userId: req.user.userId,
          propertyId,
        },
      },
    });

    if (existing) {
      return NextResponse.json(
        { success: false, error: 'Already in favorites' },
        { status: 409 }
      );
    }

    // Add to favorites
    const favorite = await prisma.favorite.create({
      data: {
        userId: req.user.userId,
        propertyId,
      },
    });

    return NextResponse.json(
      {
        success: true,
        data: favorite,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Add favorite error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to add favorite' },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}

async function deleteFavoriteHandler(
  req: AuthenticatedRequest,
  { params }: { params: { propertyId: string } }
) {
  if (!req.user) {
    return NextResponse.json(
      { success: false, error: 'Unauthorized' },
      { status: 401 }
    );
  }

  try {
    const propertyId = params.propertyId;

    await prisma.favorite.deleteMany({
      where: {
        userId: req.user.userId,
        propertyId,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Removed from favorites',
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Remove favorite error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to remove favorite' },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}

export const POST = withAuth(postFavoriteHandler);
export const DELETE = withAuth(deleteFavoriteHandler);
