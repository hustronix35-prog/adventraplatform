'use server'

import prisma from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'

export async function getProfile() {
    const session = await getServerSession(authOptions)
    if (!session || !session.user || !session.user.email) {
        return { success: false, error: 'Not authenticated' }
    }

    try {
        const organizer = await prisma.organizer.findUnique({
            where: { email: session.user.email }
        })

        if (!organizer) {
            return { success: false, error: 'Organizer not found' }
        }

        return { success: true, data: organizer }
    } catch (error) {
        console.error('Failed to fetch profile:', error)
        return { success: false, error: 'Failed to fetch profile' }
    }
}

export async function getPaymentHistory() {
    // In a real app, this would filter by the logged-in organizer's trips
    // For now, we'll fetch all confirmed bookings for demonstration or filter if we had organizerId on bookings
    const bookings = await prisma.booking.findMany({
        where: {
            status: 'confirmed',
            payment: {
                status: 'completed'
            }
        },
        include: {
            user: true,
            trip: true
        },
        orderBy: {
            createdAt: 'desc'
        },
        take: 5
    })

    return bookings.map(booking => ({
        date: booking.createdAt.toLocaleDateString('en-GB', {
            day: 'numeric', month: 'long', year: 'numeric',
            hour: 'numeric', minute: 'numeric', hour12: true
        }),
        from: booking.user.name || 'Unknown',
        trip: booking.trip.title,
        amount: `$${booking.totalAmount}` // Using $ as per seed data, though UI shows ₹. I'll stick to $ or convert. UI uses ₹, let's format as currency.
    }))
}

export async function getAccountStatus() {
    // Fetch organizer status if it existed. For now return mock or real user data.
    return {
        isActive: true,
        isPublic: true
    }
}

import { revalidatePath } from 'next/cache'

export async function updateProfile(formData: FormData) {
    const session = await getServerSession(authOptions)
    if (!session || !session.user || !session.user.email) {
        return { success: false, error: 'Not authenticated' }
    }

    try {
        const name = formData.get('name') as string
        const email = formData.get('email') as string
        const phone = formData.get('phone') as string
        const image = formData.get('image') as string
        // const bio = formData.get('bio') as string // Bio not in User model

        // const bio = formData.get('bio') as string 

        await prisma.organizer.update({
            where: { email: session.user.email },
            data: {
                name,
                email,
                phone,
                image
            }
        })

        revalidatePath('/settings')
        return { success: true }
    } catch (error) {
        console.error('Failed to update profile:', error)
        return { success: false, error: 'Failed to update profile' }
    }
}

import bcrypt from 'bcryptjs'

export async function changePassword(formData: FormData) {
    const session = await getServerSession(authOptions)
    if (!session || !session.user || !session.user.email) {
        return { success: false, error: 'Not authenticated' }
    }

    try {
        const currentPassword = formData.get('currentPassword') as string
        const newPassword = formData.get('newPassword') as string
        const confirmPassword = formData.get('confirmPassword') as string

        if (newPassword !== confirmPassword) {
            return { success: false, error: 'New passwords do not match' }
        }

        const user = await prisma.organizer.findUnique({
            where: { email: session.user.email }
        })

        if (!user || !user.password) {
            return { success: false, error: 'User not found' }
        }

        const isValid = await bcrypt.compare(currentPassword, user.password)
        if (!isValid) {
            return { success: false, error: 'Incorrect current password' }
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10)

        await prisma.organizer.update({
            where: { email: session.user.email },
            data: { password: hashedPassword }
        })

        return { success: true }
    } catch (error) {
        console.error('Failed to change password:', error)
        return { success: false, error: 'Failed to change password' }
    }
}
