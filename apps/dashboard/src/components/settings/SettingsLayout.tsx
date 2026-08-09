'use client'

import { useState } from 'react'
import SettingsGrid from './SettingsGrid'
import ProfileTab from './ProfileTab'
import SecurityTab from './SecurityTab'

export default function SettingsLayout({ user, payments }: { user: any, payments: any[] }) {
    const [activeTab, setActiveTab] = useState('account')

    const tabs = [
        { id: 'account', label: 'General' },
        { id: 'profile', label: 'Profile' },
        { id: 'security', label: 'Security' }
    ]

    return (
        <div>
            {/* Tab Navigation */}
            <div className="flex space-x-1 bg-gray-100 p-1 rounded-xl w-fit mb-8">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-all ${activeTab === tab.id
                            ? 'bg-white text-gray-900 shadow-sm'
                            : 'text-gray-500 hover:text-gray-700'
                            }`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Content Area */}
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                {activeTab === 'account' && <SettingsGrid payments={payments} initialPreferences={user?.preferences} />}
                {activeTab === 'profile' && <ProfileTab user={user || {}} />}
                {activeTab === 'security' && <SecurityTab />}
            </div>
        </div>
    )
}
