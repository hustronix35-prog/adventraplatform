'use client'

import { useState } from 'react'
import { changePassword } from '@/app/actions/settings'
import { Loader2 } from 'lucide-react'

export default function SecurityTab() {
    const [loading, setLoading] = useState(false)
    const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)

    async function handleSubmit(formData: FormData) {
        setLoading(true)
        setMessage(null)

        try {
            const result = await changePassword(formData)
            if (result.success) {
                setMessage({ type: 'success', text: 'Password changed successfully' })
                // Optional: Reset form
                const form = document.getElementById('password-form') as HTMLFormElement
                form?.reset()
            } else {
                setMessage({ type: 'error', text: result.error || 'Failed to change password' })
            }
        } catch (error) {
            setMessage({ type: 'error', text: 'An unexpected error occurred' })
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="space-y-6">
            <h2 className="text-lg font-bold text-gray-900 mb-6">Security Settings</h2>

            <form id="password-form" action={handleSubmit} className="space-y-6 max-w-md">
                <div className="space-y-2">
                    <label htmlFor="currentPassword" className="text-sm font-medium text-gray-700">Current Password</label>
                    <input
                        id="currentPassword"
                        name="currentPassword"
                        type="password"
                        required
                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                    />
                </div>
                <div className="space-y-2">
                    <label htmlFor="newPassword" className="text-sm font-medium text-gray-700">New Password</label>
                    <input
                        id="newPassword"
                        name="newPassword"
                        type="password"
                        required
                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                    />
                </div>
                <div className="space-y-2">
                    <label htmlFor="confirmPassword" className="text-sm font-medium text-gray-700">Confirm New Password</label>
                    <input
                        id="confirmPassword"
                        name="confirmPassword"
                        type="password"
                        required
                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                    />
                </div>

                {message && (
                    <div className={`p-3 rounded-lg text-sm ${message.type === 'success' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                        {message.text}
                    </div>
                )}

                <div className="pt-6 border-t border-gray-100">
                    <button
                        type="submit"
                        disabled={loading}
                        className="flex items-center gap-2 px-6 py-2.5 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors shadow-lg shadow-primary/30 disabled:opacity-50"
                    >
                        {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                        Update Password
                    </button>
                </div>
            </form>
        </div>
    )
}
