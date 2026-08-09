'use server'

import prisma from '@/lib/prisma'

export async function getDashboardStats() {
    try {
        const [totalRevenue, totalBookings, activeTrips, newCustomers] = await Promise.all([
            prisma.booking.aggregate({
                _sum: {
                    totalAmount: true
                },
                where: {
                    status: 'confirmed'
                }
            }),
            prisma.booking.count(),
            prisma.trip.count({
                where: {
                    status: 'active',
                    deletedAt: null
                }
            }),
            prisma.user.count({
                where: {
                    createdAt: {
                        gte: new Date(new Date().setDate(new Date().getDate() - 30)) // Last 30 days
                    }
                }
            })
        ])

        return {
            revenue: totalRevenue._sum.totalAmount || 0,
            bookings: totalBookings,
            activeTrips,
            newCustomers
        }
    } catch (error) {
        console.error('Failed to fetch dashboard stats:', error)
        return {
            revenue: 0,
            bookings: 0,
            activeTrips: 0,
            newCustomers: 0
        }
    }
}

export async function getRecentBookings() {
    try {
        const bookings = await prisma.booking.findMany({
            take: 5,
            orderBy: {
                createdAt: 'desc'
            },
            include: {
                user: {
                    select: {
                        name: true,
                        email: true
                    }
                },
                trip: {
                    select: {
                        title: true
                    }
                }
            }
        })

        return bookings.map(booking => ({
            id: booking.id,
            user: booking.user.name || booking.user.email,
            trip: booking.trip.title,
            date: booking.createdAt.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
            amount: `$${booking.totalAmount}`,
            status: booking.status.charAt(0).toUpperCase() + booking.status.slice(1),
            avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(booking.user.name || 'User')}&background=random`
        }))
    } catch (error) {
        console.error('Failed to fetch recent bookings:', error)
        return []
    }
}

export async function getPopularTrips() {
    try {
        // Since we don't have a direct 'sales' count on Trip, we can aggregate bookings
        // Or for now, we can just fetch trips and mock the sales count if needed, 
        // but let's try to do it properly with grouping if possible, or just fetch trips with booking count

        const trips = await prisma.trip.findMany({
            take: 5,
            where: {
                deletedAt: null
            },
            include: {
                _count: {
                    select: { bookings: true }
                }
            },
            orderBy: {
                bookings: {
                    _count: 'desc'
                }
            }
        })

        return trips.map(trip => ({
            id: trip.id,
            title: trip.title,
            image: trip.image || 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            sales: trip._count.bookings,
            rating: trip.rating
        }))
    } catch (error) {
        console.error('Failed to fetch popular trips:', error)
        return []
    }
}

export async function getRevenueData() {
    try {
        // Group bookings by month for the current year
        // Prisma doesn't support complex date grouping easily without raw queries in SQLite
        // So we'll fetch all confirmed bookings for the last 6 months and aggregate in JS

        const sixMonthsAgo = new Date()
        sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6)

        const bookings = await prisma.booking.findMany({
            where: {
                status: 'confirmed',
                createdAt: {
                    gte: sixMonthsAgo
                }
            },
            select: {
                createdAt: true,
                totalAmount: true
            }
        })

        const monthlyRevenue = new Map<string, number>()

        // Initialize last 6 months
        for (let i = 5; i >= 0; i--) {
            const d = new Date()
            d.setMonth(d.getMonth() - i)
            const month = d.toLocaleString('default', { month: 'short' })
            monthlyRevenue.set(month, 0)
        }

        bookings.forEach(booking => {
            const month = booking.createdAt.toLocaleString('default', { month: 'short' })
            if (monthlyRevenue.has(month)) {
                monthlyRevenue.set(month, (monthlyRevenue.get(month) || 0) + booking.totalAmount)
            }
        })

        return Array.from(monthlyRevenue.entries()).map(([name, revenue]) => ({
            name,
            revenue
        }))
    } catch (error) {
        console.error('Failed to fetch revenue data:', error)
        return []
    }
}
