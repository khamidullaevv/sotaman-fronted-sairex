import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { withAuth, AuthenticatedRequest } from '@/app/api/middleware';

const prisma = new PrismaClient();

async function getFavoritesHandler(req: AuthenticatedRequest) {
  if (!req.user) {
    return NextResponse.json(
      { success: false, error: 'Unauthorized' },
      { status: 401 }
    );
  }

  try {
    const favorites = await prisma.favorite.findMany({
      where: { userId: req.user.userId },
      include: {
        property: {
          select: {
            id: true,
            title: true,
            price: true,
            type: true,
            city: true,
            imageUrl: true,
            bedrooms: true,
            bathrooms: true,
            area: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json(
      {
        success: true,
        data: favorites,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Get favorites error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch favorites' },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}

export const GET = withAuth(getFavoritesHandler);
