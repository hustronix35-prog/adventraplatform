'use server'

import prisma from '@/lib/prisma'

export async function getBookings() {
    try {
        const bookings = await prisma.booking.findMany({
            include: {
                user: true,
                trip: true,
                payment: true
            },
            orderBy: {
                createdAt: 'desc',
            },
        })

        return bookings.map(booking => ({
            id: `#${booking.id.slice(-6).toUpperCase()}`,
            user: booking.user.name || 'Unknown',
            email: booking.user.email,
            trip: booking.trip.title,
            date: booking.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
            amount: `$${booking.totalAmount.toLocaleString()}`,
            status: booking.status.charAt(0).toUpperCase() + booking.status.slice(1),
            payment: booking.payment?.status
                ? booking.payment.status.charAt(0).toUpperCase() + booking.payment.status.slice(1)
                : 'Pending',
            avatar: booking.user.image || null,
        }))
    } catch (error) {
        console.error('Failed to fetch bookings:', error)
        return []
    }
}
