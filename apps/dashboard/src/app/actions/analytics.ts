'use server'

import prisma from '@/lib/prisma'

export async function getAnalyticsData() {
    try {
        // 1. Fetch all confirmed bookings with trip details
        const bookings = await prisma.booking.findMany({
            where: { status: 'confirmed' },
            include: { trip: true }
        })

        // 2. Calculate Total Revenue & Counts
        const revenue = bookings.reduce((sum, booking) => sum + booking.totalAmount, 0)
        const bookingsCount = bookings.length

        // 3. Trip Performance (Bookings per trip)
        const tripCounts: Record<string, { name: string, booked: number, total: number }> = {}
        bookings.forEach(booking => {
            const tripId = booking.tripId
            if (!tripCounts[tripId]) {
                tripCounts[tripId] = {
                    name: booking.trip.title,
                    booked: 0,
                    total: booking.trip.capacity || 20
                }
            }
            tripCounts[tripId].booked += 1
        })
        const tripPerformance = Object.values(tripCounts)
            .sort((a, b) => b.booked - a.booked)
            .slice(0, 5)

        // 4. Monthly Aggregation (Revenue, Messages, Engagement)
        const currentYear = new Date().getFullYear()
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
        const revenueByMonth = new Array(12).fill(0)
        const bookingsByMonth = new Array(12).fill(0)

        bookings.forEach(booking => {
            const date = new Date(booking.date)
            if (date.getFullYear() === currentYear) {
                const monthIdx = date.getMonth()
                revenueByMonth[monthIdx] += booking.totalAmount
                bookingsByMonth[monthIdx] += 1
            }
        })

        const revenueData = months.map((name, index) => ({
            name,
            value: revenueByMonth[index]
        }))

        // Mock Messages/Engagement based on booking volume
        // (Assuming 5 messages per booking, 50% response rate variation)
        const messagesData = months.map((name, index) => {
            const base = bookingsByMonth[index] * 5 + 10 // +10 base activity
            return {
                name,
                received: base,
                response: Math.floor(base * 0.8)
            }
        })

        // Weekly Engagement (Mocked based on recent activity pattern)
        const engagementData = [
            { name: 'Mon', value: 45 },
            { name: 'Tue', value: 52 },
            { name: 'Wed', value: 38 },
            { name: 'Thu', value: 65 },
            { name: 'Fri', value: 48 },
            { name: 'Sat', value: 90 },
            { name: 'Sun', value: 85 },
        ]

        return {
            revenue,
            bookingsCount,
            tripPerformance,
            revenueData,
            engagementData,
            messagesData
        }

    } catch (error) {
        console.error('Error fetching analytics:', error)
        // Fallback robust data
        return {
            revenue: 0,
            bookingsCount: 0,
            tripPerformance: [],
            revenueData: [],
            engagementData: [],
            messagesData: []
        }
    }
}
