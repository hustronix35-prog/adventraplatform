import { getPaymentHistory, getProfile } from '@/app/actions/settings'
import { Search } from 'lucide-react'
import SettingsLayout from '@/components/settings/SettingsLayout'

export default async function SettingsPage() {
    const payments = await getPaymentHistory()
    const profileRes = await getProfile()
    const user = profileRes.success ? profileRes.data : null

    return (
        <div className="max-w-6xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
            </div>

            <SettingsLayout user={user} payments={payments} />
        </div>
    )
}

