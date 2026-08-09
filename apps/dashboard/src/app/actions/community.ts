'use server'

import prisma from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { revalidatePath } from 'next/cache'

export async function getCommunities() {
    const session = await getServerSession(authOptions)
    if (!session?.user?.email) return []

    // Fetch all circles. In a real app, maybe only ones the organizer owns or is part of?
    // For now, fetch ALL circles as requested "list communities"
    const circles = await prisma.circle.findMany({
        include: {
            messages: {
                orderBy: { createdAt: 'desc' },
                take: 1,
                include: {
                    user: true,
                    organizer: true
                }
            }
        }
    })

    return circles.map(circle => {
        const lastMsg = circle.messages[0]
        let senderName = 'Unknown';
        if (lastMsg) {
            senderName = lastMsg.sender === 'ORGANIZER' ? 'You' : lastMsg.user?.name || 'User';
        }

        return {
            id: circle.id,
            name: circle.name,
            avatar: circle.image || 'https://ui-avatars.com/api/?name=' + encodeURIComponent(circle.name) + '&background=random',
            lastMessage: lastMsg
                ? `${senderName}: ${lastMsg.content}`
                : 'No messages yet',
            time: lastMsg ? lastMsg.createdAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '',
            online: false
        }
    })
}

export async function getCommunityMessages(circleId: string) {
    const session = await getServerSession(authOptions)
    if (!session?.user?.email) return []

    const messages = await prisma.message.findMany({
        where: { circleId },
        orderBy: { createdAt: 'asc' },
        include: {
            user: true,
            organizer: true
        }
    })

    return messages.map(msg => ({
        id: msg.id,
        senderId: msg.sender === 'ORGANIZER' ? 'me' : msg.userId || 'unknown',
        text: msg.content,
        time: msg.createdAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isMe: msg.sender === 'ORGANIZER',
        senderName: msg.sender === 'ORGANIZER' ? 'You' : msg.user?.name || 'User',
        senderAvatar: msg.sender === 'ORGANIZER'
            ? msg.organizer?.image
            : msg.user?.image || 'https://ui-avatars.com/api/?name=User&background=random'
    }))
}

export async function sendCommunityMessage(circleId: string, content: string) {
    const session = await getServerSession(authOptions)
    if (!session?.user?.email) return null

    const organizer = await prisma.organizer.findUnique({
        where: { email: session.user.email }
    })

    if (!organizer) return null

    const message = await prisma.message.create({
        data: {
            content,
            sender: 'ORGANIZER',
            organizerId: organizer.id,
            circleId,
        }
    })

    revalidatePath('/community')

    return {
        id: message.id,
        senderId: 'me',
        text: message.content,
        time: message.createdAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isMe: true
    }
}
