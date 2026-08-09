'use client'

import ChatLayout from '@/components/chat/ChatLayout'
import { useState, useEffect } from 'react'
import { getCommunityMessages, sendCommunityMessage } from '@/app/actions/community'

interface CommunityClientProps {
    initialTrips: any[]
}

export default function CommunityClient({ initialTrips }: CommunityClientProps) {
    const [activeTrip, setActiveTrip] = useState(initialTrips[0])
    const [messages, setMessages] = useState<any[]>([])

    useEffect(() => {
        if (activeTrip) {
            getCommunityMessages(activeTrip.id).then(setMessages)
        }
    }, [activeTrip])

    const handleSendMessage = async (tripId: string, content: string) => {
        const newMsg = await sendCommunityMessage(tripId, content)
        if (newMsg) {
            setMessages(prev => [...prev, newMsg])
        }
        return newMsg
    }

    // We need to adapt ChatLayout to accept our handleSendMessage wrapper
    // But ChatLayout imports sendMessage directly. 
    // I should modify ChatLayout to accept an onSendMessage prop.
    // For now, I will modify ChatLayout in the next step to be more reusable.

    return (
        <ChatLayout
            title="Community"
            contacts={initialTrips}
            messages={messages}
            activeContact={activeTrip}
            onContactSelect={setActiveTrip}
            onSendMessage={handleSendMessage}
        />
    )
}
