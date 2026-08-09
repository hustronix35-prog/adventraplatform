"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/admin-auth";

export async function getAdminTrips() {
    await requireAdmin();
    try {
        const trips = await prisma.trip.findMany({
            orderBy: { createdAt: 'desc' },
            include: {
                _count: {
                    select: { bookings: true }
                }
            }
        });
        return { success: true, data: trips };
    } catch (error) {
        console.error("Failed to fetch admin trips:", error);
        return { success: false, error: "Failed to fetch trips" };
    }
}

export async function toggleTripStatus(id: string, currentStatus: string) {
    await requireAdmin();
    try {
        // Simple toggle for now, can be expanded to specific statuses
        const newStatus = currentStatus === 'active' ? 'draft' : 'active';

        await prisma.trip.update({
            where: { id },
            data: { status: newStatus }
        });

        revalidatePath('/trips');
        return { success: true };
    } catch (error) {
        console.error("Failed to toggle trip status:", error);
        return { success: false, error: "Failed to update trip status" };
    }
}

export async function createTrip(data: any) {
    await requireAdmin();
    try {
        // Basic validation could go here
        const trip = await prisma.trip.create({
            data: {
                ...data,
                price: parseInt(data.price),
                durationDays: parseInt(data.durationDays),
                capacity: parseInt(data.capacity || "15"),
                status: "draft",
                // Serialize arrays to JSON strings
                inclusions: JSON.stringify(data.inclusions || []),
                exclusions: JSON.stringify(data.exclusions || []),
                itinerary: JSON.stringify(data.itinerary || []),
                highlights: JSON.stringify(data.highlights || []),
                placesOfInterest: JSON.stringify(data.placesOfInterest || []),
                route: JSON.stringify(data.route || [])
            }
        });

        revalidatePath('/trips');
        return { success: true, data: trip };
    } catch (error) {
        console.error("Failed to create trip:", error);
        return { success: false, error: "Failed to create trip" };
    }
}

export async function getDashboardStats() {
    try {
        const [totalTrips, totalBookings, totalRevenueResult] = await Promise.all([
            prisma.trip.count(),
            prisma.booking.count(),
            prisma.booking.aggregate({
                _sum: { totalAmount: true },
                where: { status: 'confirmed' } // Only count confirmed bookings
            })
        ]);

        const recentBookings = await prisma.booking.findMany({
            take: 5,
            orderBy: { createdAt: 'desc' },
            include: {
                user: { select: { name: true, email: true } },
                trip: { select: { title: true } }
            }
        });

        return {
            success: true,
            data: {
                totalTrips,
                totalBookings,
                totalRevenue: totalRevenueResult._sum?.totalAmount || 0,
                recentBookings
            }
        };
    } catch (error) {
        console.error("Failed to fetch dashboard stats:", error);
        return { success: false, error: "Failed to load dashboard data" };
    }
}
