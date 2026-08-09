'use server'

import prisma from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { revalidatePath } from 'next/cache'

export async function getOrganizerProfile() {
    const session = await getServerSession(authOptions)
    if (!session?.user?.email) return null

    const organizer = await prisma.organizer.findUnique({
        where: { email: session.user.email }
    })

    return organizer
}

export async function updateOrganizerProfile(formData: FormData) {
    console.log("[updateOrganizerProfile] Starting update...");

    const session = await getServerSession(authOptions)
    if (!session?.user?.email) {
        console.log("[updateOrganizerProfile] No session or email found.");
        return { error: 'Not authenticated' }
    }

    console.log("[updateOrganizerProfile] Authenticated user:", session.user.email);

    const organizer = await prisma.organizer.findUnique({
        where: { email: session.user.email }
    })

    if (!organizer) {
        console.log("[updateOrganizerProfile] Organizer not found for email:", session.user.email);
        return { error: 'Organizer not found' }
    }

    console.log("[updateOrganizerProfile] Found organizer:", organizer.id);

    const data: any = {}
    const fields = [
        'name', 'phone', 'agencyName', 'businessId', 'gstId',
        'experienceYears', 'officeLocation', 'website', 'linkedin',
        'instagram', 'accountHolderName', 'bankName', 'accountNumber', 'ifscCode'
    ]

    fields.forEach(field => {
        const value = formData.get(field)
        if (value !== null) {
            data[field] = value
            // console.log(`[updateOrganizerProfile] Field ${field}:`, value); // Uncomment to debug specific values
        }
    })

    try {
        const result = await prisma.organizer.update({
            where: { id: organizer.id },
            data
        })
        console.log("[updateOrganizerProfile] Update successful:", result.id);
        revalidatePath('/profile')
        return { success: true }
    } catch (error) {
        console.error('[updateOrganizerProfile] Failed to update profile:', error)
        return { error: 'Failed to update profile' }
    }
}
