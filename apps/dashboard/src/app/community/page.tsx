import { getCommunities } from '@/app/actions/community'
import CommunityClient from './CommunityClient'

export default async function CommunityPage() {
    const trips = await getCommunities()

    return (
        <CommunityClient initialTrips={trips} />
    )
}
