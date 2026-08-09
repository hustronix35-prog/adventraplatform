import { getOrganizerProfile } from '@/app/actions/organizer'
import ProfileForm from './ProfileForm'

export const dynamic = 'force-dynamic'

export default async function ProfilePage() {
    const organizer = await getOrganizerProfile()

    return (
        <div className="max-w-4xl mx-auto pb-10">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-2xl font-bold text-gray-900">Profile</h1>
            </div>

            <ProfileForm organizer={organizer} />
        </div>
    )
}
