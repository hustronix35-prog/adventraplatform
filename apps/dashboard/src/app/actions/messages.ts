'use server'

import prisma from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'

export async function getConversations() {
    const session = await getServerSession(authOptions)
    if (!session?.user?.email) return []

    const organizer = await prisma.organizer.findUnique({
        where: { email: session.user.email }
    })

    if (!organizer) return []

    // Get all messages involving this organizer
    const messages = await prisma.message.findMany({
        where: { organizerId: organizer.id },
        orderBy: { createdAt: 'asc' }, // Sort by oldest first for correct chat order
        include: { user: true }
    })

    // Group by user to form conversations
    const conversationsMap = new Map()

    for (const msg of messages) {
        if (!conversationsMap.has(msg.userId)) {
            conversationsMap.set(msg.userId, {
                id: msg.userId,
                name: msg.user?.name || 'Unknown User',
                avatar: msg.user?.image || 'https://ui-avatars.com/api/?name=User&background=random',
                lastMessage: msg.content,
                time: msg.createdAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                unread: 0, // TODO: Implement unread count
                online: false, // TODO: Implement online status
                messages: []
            })
        }
        conversationsMap.get(msg.userId).messages.push({
            id: msg.id,
            senderId: msg.sender === 'ORGANIZER' ? 'me' : msg.userId,
            text: msg.content,
            time: msg.createdAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            isMe: msg.sender === 'ORGANIZER'
        })
    }

    return Array.from(conversationsMap.values())
}

export async function sendMessage(userId: string, content: string) {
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
            userId,
        }
    })

    return {
        id: message.id,
        senderId: 'me',
        text: message.content,
        time: message.createdAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isMe: true
    }
}
