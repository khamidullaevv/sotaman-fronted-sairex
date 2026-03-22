import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { withAuth, AuthenticatedRequest } from '@/app/api/middleware';
import { z } from 'zod';

const prisma = new PrismaClient();

const createViewingSchema = z.object({
  propertyId: z.string(),
  requestedDate: z.string().datetime(),
  notes: z.string().optional(),
});

async function getViewingRequestsHandler(req: AuthenticatedRequest) {
  if (!req.user) {
    return NextResponse.json(
      { success: false, error: 'Unauthorized' },
      { status: 401 }
    );
  }

  try {
    const viewingRequests = await prisma.viewingRequest.findMany({
      where: { userId: req.user.userId },
      include: {
        property: {
          select: {
            id: true,
            title: true,
            price: true,
            city: true,
            imageUrl: true,
          },
        },
      },
      orderBy: { requestedDate: 'asc' },
    });

    return NextResponse.json(
      {
        success: true,
        data: viewingRequests,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Get viewing requests error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch viewing requests' },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}

async function postViewingRequestHandler(req: AuthenticatedRequest) {
  if (!req.user) {
    return NextResponse.json(
      { success: false, error: 'Unauthorized' },
      { status: 401 }
    );
  }

  try {
    const body = await req.json();
    const { propertyId, requestedDate, notes } = createViewingSchema.parse(body);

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

    // Create viewing request
    const viewingRequest = await prisma.viewingRequest.create({
      data: {
        propertyId,
        userId: req.user.userId,
        requestedDate: new Date(requestedDate),
        notes,
      },
      include: {
        property: {
          select: {
            id: true,
            title: true,
            price: true,
            city: true,
          },
        },
      },
    });

    return NextResponse.json(
      {
        success: true,
        data: viewingRequest,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Create viewing request error:', error);

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          success: false,
          error: 'Validation failed',
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { success: false, error: 'Failed to create viewing request' },
      { status: 500 }
    );
  } finally {
    await prisma.$disconnect();
  }
}

export const GET = withAuth(getViewingRequestsHandler);
export const POST = withAuth(postViewingRequestHandler);
