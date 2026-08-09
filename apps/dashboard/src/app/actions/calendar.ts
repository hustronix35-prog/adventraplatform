'use server'

import prisma from '@/lib/prisma'
import { requireAdmin } from '@/lib/admin-auth'

export async function getCalendarEvents() {
    await requireAdmin()

    try {
        const [bookings, trips] = await Promise.all([
            prisma.booking.findMany({
                include: {
                    trip: { select: { title: true } },
                    user: { select: { name: true, email: true } },
                    payment: true
                },
                where: {
                    // Optional: Filter by date range for optimization? For now fetch all.
                },
                orderBy: { date: 'asc' }
            }),
            prisma.trip.findMany({
                where: {
                    startDate: { not: null },
                    deletedAt: null
                },
                select: {
                    id: true,
                    title: true,
                    startDate: true,
                    endDate: true,
                    status: true
                }
            })
        ])

        const bookingEvents = bookings.map(booking => {
            // Determine color based on status
            let color = '#3B82F6' // blue (default/confirmed)
            if (booking.status === 'pending') color = '#F59E0B' // orange
            if (booking.status === 'cancelled') color = '#EF4444' // red
            if (booking.status === 'completed') color = '#10B981' // green

            return {
                id: booking.id,
                title: `${booking.trip.title} - ${booking.user.name || booking.user.email}`,
                start: booking.date,
                end: booking.date, // Single day event for now, or calculate based on duration
                allDay: true,
                status: booking.status,
                color: color,
                extendedProps: {
                    guests: booking.guests,
                    totalAmount: booking.totalAmount,
                    paymentStatus: booking.payment?.status || 'unknown'
                }
            }
        })

        const tripEvents = trips.map(trip => {
            return {
                id: `trip-${trip.id}`,
                title: `Trip: ${trip.title}`,
                start: trip.startDate,
                end: trip.endDate || trip.startDate, // Fallback to single day if no end date
                allDay: true,
                status: trip.status,
                color: '#8B5CF6', // Purple for Trips
                extendedProps: {
                    type: 'trip'
                }
            }
        })

        return { success: true, data: [...bookingEvents, ...tripEvents] }
    } catch (error) {
        console.error('Failed to fetch calendar events:', error)
        return { success: false, error: 'Failed to load calendar' }
    }
}
