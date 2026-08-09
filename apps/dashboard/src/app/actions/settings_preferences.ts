'use server'

import prisma from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { revalidatePath } from 'next/cache'

export async function updateAccountSettings(settings: any) {
    const session = await getServerSession(authOptions)
    if (!session || !session.user || !session.user.email) {
        return { success: false, error: 'Not authenticated' }
    }

    try {
        await prisma.organizer.update({
            where: { email: session.user.email },
            data: {
                preferences: JSON.stringify(settings)
            }
        })

        revalidatePath('/settings')
        return { success: true }
    } catch (error) {
        console.error('Failed to update settings:', error)
        return { success: false, error: 'Failed to update settings' }
    }
}
