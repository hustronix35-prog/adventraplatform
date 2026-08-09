'use server'

import prisma from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function getTrips() {
    try {
        const trips = await prisma.trip.findMany({
            where: {
                deletedAt: null,
            },
            orderBy: {
                createdAt: 'desc',
            },
        })
        return { success: true, data: trips }
    } catch (error) {
        console.error('Failed to fetch trips:', error)
        return { success: false, error: 'Failed to fetch trips' }
    }
}

export async function getTrip(id: string) {
    try {
        const trip = await prisma.trip.findUnique({
            where: { id },
            include: { bookings: true },
        })
        return { success: true, data: trip }
    } catch (error) {
        console.error('Failed to fetch trip:', error)
        return { success: false, error: 'Failed to fetch trip' }
    }
}

export async function createTrip(formData: FormData) {
    try {
        const title = formData.get('title') as string;
        const description = formData.get('description') as string;
        const location = formData.get('startingLocation') as string || 'Unknown';
        const price = Number(formData.get('price')) || 0;
        const duration = formData.get('duration') as string; // You might want to calculate this from dates
        const image = formData.get('image') as string;
        const status = formData.get('status') as string || 'draft';
        const gallery = formData.get('gallery') as string;
        const highlights = formData.get('highlights') as string;
        const route = formData.get('route') as string;
        const inclusions = formData.get('inclusions') as string;
        const exclusions = formData.get('exclusions') as string;
        const placesOfInterest = formData.get('placesOfInterest') as string;
        const requirements = formData.get('requirements') as string;
        const routeImage = formData.get('routeImage') as string;
        const itinerary = formData.get('itinerary') as string;

        // New fields
        const startDate = formData.get('startDate') ? new Date(formData.get('startDate') as string) : null;
        const endDate = formData.get('endDate') ? new Date(formData.get('endDate') as string) : null;
        const isPrivate = formData.get('isPrivate') === 'on';
        const isTest = formData.get('isTest') === 'on';
        const capacity = Number(formData.get('capacity')) || null;
        const startingLocation = formData.get('startingLocation') as string;
        const returnLocation = formData.get('returnLocation') as string;
        const difficulty = formData.get('difficulty') as string;
        const platformFee = Number(formData.get('platformFee')) || null;
        const discountAmount = Number(formData.get('discountAmount')) || null;
        const cancellationPolicy = formData.get('cancellationPolicy') as string;
        const termsAndConditions = formData.get('termsAndConditions') as string;

        await prisma.trip.create({
            data: {
                title,
                description,
                location,
                price,
                duration,
                image,
                status,
                gallery,
                highlights,
                route,
                inclusions,
                exclusions,
                placesOfInterest,
                requirements,
                routeImage,
                itinerary,
                startDate,
                endDate,
                isPrivate,
                isTest,
                capacity,
                startingLocation,
                returnLocation,
                difficulty,
                platformFee,
                discountAmount,
                cancellationPolicy,
                termsAndConditions,
            },
        });

        revalidatePath('/trips');
        return { success: true };
    } catch (error) {
        console.error('Failed to create trip:', error);
        return { success: false, error: 'Failed to create trip' };
    }
}

export async function updateTrip(id: string, formData: FormData) {
    try {
        const title = formData.get('title') as string;
        const description = formData.get('description') as string;
        const location = formData.get('startingLocation') as string || 'Unknown';
        const price = Number(formData.get('price')) || 0;
        const duration = formData.get('duration') as string;
        const image = formData.get('image') as string;
        const status = formData.get('status') as string || 'draft';
        const gallery = formData.get('gallery') as string;
        const highlights = formData.get('highlights') as string;
        const route = formData.get('route') as string;
        const inclusions = formData.get('inclusions') as string;
        const exclusions = formData.get('exclusions') as string;
        const placesOfInterest = formData.get('placesOfInterest') as string;
        const requirements = formData.get('requirements') as string;
        const routeImage = formData.get('routeImage') as string;
        const itinerary = formData.get('itinerary') as string;

        // New fields
        const startDate = formData.get('startDate') ? new Date(formData.get('startDate') as string) : null;
        const endDate = formData.get('endDate') ? new Date(formData.get('endDate') as string) : null;
        const isPrivate = formData.get('isPrivate') === 'on';
        const isTest = formData.get('isTest') === 'on';
        const capacity = Number(formData.get('capacity')) || null;
        const startingLocation = formData.get('startingLocation') as string;
        const returnLocation = formData.get('returnLocation') as string;
        const difficulty = formData.get('difficulty') as string;
        const platformFee = Number(formData.get('platformFee')) || null;
        const discountAmount = Number(formData.get('discountAmount')) || null;
        const cancellationPolicy = formData.get('cancellationPolicy') as string;
        const termsAndConditions = formData.get('termsAndConditions') as string;

        await prisma.trip.update({
            where: { id },
            data: {
                title,
                description,
                location,
                price,
                duration,
                image,
                status,
                gallery,
                highlights,
                route,
                inclusions,
                exclusions,
                placesOfInterest,
                requirements,
                routeImage,
                itinerary,
                startDate,
                endDate,
                isPrivate,
                isTest,
                capacity,
                startingLocation,
                returnLocation,
                difficulty,
                platformFee,
                discountAmount,
                cancellationPolicy,
                termsAndConditions,
            },
        });

        revalidatePath('/trips');
        revalidatePath(`/trips/${id}`);
        return { success: true };
    } catch (error) {
        console.error('Failed to update trip:', error);
        return { success: false, error: 'Failed to update trip' };
    }
}

export async function deleteTrip(id: string) {
    try {
        await prisma.trip.update({
            where: { id },
            data: {
                deletedAt: new Date(),
            },
        })

        revalidatePath('/trips')
        return { success: true }
    } catch (error) {
        console.error('Failed to delete trip:', error)
        return { success: false, error: 'Failed to delete trip' }
    }
}

export async function restoreTrip(id: string) {
    try {
        await prisma.trip.update({
            where: { id },
            data: {
                deletedAt: null,
            },
        })

        revalidatePath('/trips')
        return { success: true }
    } catch (error) {
        console.error('Failed to restore trip:', error)
        return { success: false, error: 'Failed to restore trip' }
    }
}
