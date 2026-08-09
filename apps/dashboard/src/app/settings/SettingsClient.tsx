'use client'

import { useState } from 'react'
import { User, Bell, Lock, Globe, CreditCard, HelpCircle } from 'lucide-react'
import ProfileTab from '@/components/settings/ProfileTab'
import SecurityTab from '@/components/settings/SecurityTab'
import { cn } from '@/lib/utils'

interface SettingsClientProps {
    user: any
}

export default function SettingsClient({ user }: SettingsClientProps) {
    const [activeTab, setActiveTab] = useState('profile')

    const tabs = [
        { id: 'profile', label: 'Profile', icon: User },
        { id: 'security', label: 'Security', icon: Lock },
        { id: 'notifications', label: 'Notifications', icon: Bell },
        { id: 'language', label: 'Language', icon: Globe },
        { id: 'billing', label: 'Billing', icon: CreditCard },
        { id: 'help', label: 'Help & Support', icon: HelpCircle },
    ]

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
                <p className="text-gray-500">Manage your account preferences and dashboard settings.</p>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col md:flex-row min-h-[600px]">
                {/* Sidebar */}
                <div className="w-full md:w-64 bg-gray-50 p-4 border-b md:border-b-0 md:border-r border-gray-100">
                    <nav className="space-y-1">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={cn(
                                    "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all text-left",
                                    activeTab === tab.id
                                        ? "bg-white text-primary shadow-sm"
                                        : "text-gray-600 hover:bg-white/50 hover:text-gray-900"
                                )}
                            >
                                <tab.icon className="w-4 h-4" />
                                {tab.label}
                            </button>
                        ))}
                    </nav>
                </div>

                {/* Content */}
                <div className="flex-1 p-8">
                    {activeTab === 'profile' && <ProfileTab user={user} />}
                    {activeTab === 'security' && <SecurityTab />}
                    {activeTab !== 'profile' && activeTab !== 'security' && (
                        <div className="flex flex-col items-center justify-center h-full text-gray-400">
                            <div className="w-12 h-12 mb-4 opacity-20 bg-gray-300 rounded-full" />
                            <p>This section is coming soon.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
