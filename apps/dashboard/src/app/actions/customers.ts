'use server'

import prisma from '@/lib/prisma'

export async function getCustomers() {
    try {
        const customers = await prisma.user.findMany({
            include: {
                bookings: true,
            },
            orderBy: {
                createdAt: 'desc',
            },
        })

        return customers.map(customer => {
            const totalSpent = customer.bookings.reduce((sum, booking) => sum + booking.totalAmount, 0)
            const tripsCount = customer.bookings.length

            // Determine status based on recent activity or other logic
            // For now, let's say they are active if they have at least one booking
            const status = tripsCount > 0 ? 'Active' : 'Inactive'

            return {
                id: customer.id,
                name: customer.name || 'Unknown',
                email: customer.email,
                phone: customer.phone || 'N/A',
                location: customer.location || 'Unknown',
                joinDate: customer.createdAt.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
                totalSpent: `$${totalSpent.toLocaleString()}`,
                trips: tripsCount,
                avatar: customer.image || null,
                status,
            }
        })
    } catch (error) {
        console.error('Failed to fetch customers:', error)
        return []
    }
}

import bcrypt from 'bcryptjs'
import { revalidatePath } from 'next/cache'

export async function createCustomer(formData: FormData) {
    try {
        const name = formData.get('name') as string
        const email = formData.get('email') as string
        const phone = formData.get('phone') as string
        const location = formData.get('location') as string
        const image = formData.get('image') as string

        // Hash a default password
        const hashedPassword = await bcrypt.hash('adventra123', 10)

        await prisma.user.create({
            data: {
                name,
                email,
                phone,
                location,
                image,
                password: hashedPassword,
            },
        })

        revalidatePath('/customers')
        return { success: true }
    } catch (error) {
        console.error('Failed to create customer:', error)
        return { success: false, error: 'Failed to create customer' }
    }
}

export async function updateCustomer(formData: FormData) {
    try {
        const id = formData.get('id') as string
        const name = formData.get('name') as string
        const email = formData.get('email') as string
        const phone = formData.get('phone') as string
        const location = formData.get('location') as string
        const image = formData.get('image') as string

        await prisma.user.update({
            where: { id },
            data: {
                name,
                email,
                phone,
                location,
                image,
            },
        })

        revalidatePath('/customers')
        return { success: true }
    } catch (error) {
        console.error('Failed to update customer:', error)
        return { success: false, error: 'Failed to update customer' }
    }
}

export async function deleteCustomer(id: string) {
    try {
        // First delete related bookings to avoid foreign key constraints
        await prisma.booking.deleteMany({
            where: { userId: id },
        })

        await prisma.user.delete({
            where: { id },
        })

        revalidatePath('/customers')
        return { success: true }
    } catch (error) {
        console.error('Failed to delete customer:', error)
        return { success: false, error: 'Failed to delete customer' }
    }
}
