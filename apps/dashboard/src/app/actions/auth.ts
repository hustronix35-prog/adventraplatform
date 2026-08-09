'use server'

import prisma from '@/lib/prisma'
import bcrypt from 'bcryptjs'

export async function registerOrganizer(formData: FormData) {
    try {
        const name = formData.get('name') as string
        const email = formData.get('email') as string
        const password = formData.get('password') as string

        if (!name || !email || !password) {
            return { success: false, error: 'Missing required fields' }
        }

        const existingOrganizer = await prisma.organizer.findUnique({
            where: { email },
        })

        if (existingOrganizer) {
            return { success: false, error: 'Email already registered' }
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        await prisma.organizer.create({
            data: {
                name,
                email,
                password: hashedPassword,
            },
        })

        return { success: true }
    } catch (error) {
        console.error('Registration error:', error)
        return { success: false, error: (error as Error).message }
    }
}
