'use client'

import { useState, useEffect } from 'react'
import { Download, Trash2, ChevronDown, Save } from 'lucide-react'
import { updateAccountSettings } from '@/app/actions/settings_preferences'
import { toast } from 'sonner' // Assuming sonner or similar exists, else simple alert

interface Payment {
    date: string;
    from: string;
    trip: string;
    amount: string;
}

export default function SettingsGrid({ payments, initialPreferences }: { payments: Payment[], initialPreferences?: any }) {
    // Parse initial preferences if they exist
    const prefs = initialPreferences ? (typeof initialPreferences === 'string' ? JSON.parse(initialPreferences) : initialPreferences) : {}

    const [twoFactor, setTwoFactor] = useState(prefs.twoFactor ?? true)
    const [emailNotif, setEmailNotif] = useState(prefs.emailNotif ?? true)
    const [smsNotif, setSmsNotif] = useState(prefs.smsNotif ?? false)
    const [pushNotif, setPushNotif] = useState(prefs.pushNotif ?? true)
    const [isPublic, setIsPublic] = useState(prefs.isPublic ?? true)
    const [isActive, setIsActive] = useState(prefs.isActive ?? true)
    const [darkMode, setDarkMode] = useState(prefs.darkMode ?? false)

    const [saving, setSaving] = useState(false)

    async function handleSave() {
        setSaving(true)
        const settings = {
            twoFactor,
            emailNotif,
            smsNotif,
            pushNotif,
            isPublic,
            isActive,
            darkMode
        }

        try {
            const res = await updateAccountSettings(settings)
            if (res.success) {
                // simple alert if no toast lib, but usually there is one. 
                // using native alert as fallback or console
                // The project has 'sonner' in package.json
                toast.success('Settings saved successfully')
            } else {
                toast.error('Failed to save settings')
            }
        } catch (e) {
            toast.error('An error occurred')
        } finally {
            setSaving(false)
        }
    }

    const Toggle = ({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) => (
        <button
            onClick={() => onChange(!checked)}
            aria-label={label}
            className={`w-12 h-6 rounded-full transition-colors relative ${checked ? 'bg-indigo-600' : 'bg-gray-200'}`}
        >
            <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-transform ${checked ? 'left-7' : 'left-1'}`} />
        </button>
    )

    return (
        <div className="grid grid-cols-2 gap-6 pb-20 relative">
            {/* Account Settings */}
            <div className="bg-indigo-50/50 p-6 rounded-3xl border border-indigo-100">
                <h3 className="font-bold text-gray-900 mb-4">Account Settings</h3>
                <div className="bg-white p-4 rounded-xl flex justify-between items-center shadow-sm">
                    <span className="text-sm font-medium text-gray-700">Two-factor Authentication</span>
                    <Toggle checked={twoFactor} onChange={setTwoFactor} label="Toggle Two-factor Authentication" />
                </div>

                <h3 className="font-bold text-gray-900 mt-6 mb-4">Notification Preferences</h3>
                <div className="space-y-3">
                    <div className="bg-white p-4 rounded-xl flex justify-between items-center shadow-sm">
                        <span className="text-sm font-medium text-gray-700">Email</span>
                        <Toggle checked={emailNotif} onChange={setEmailNotif} label="Toggle Email Notifications" />
                    </div>
                    <div className="bg-white p-4 rounded-xl flex justify-between items-center shadow-sm">
                        <span className="text-sm font-medium text-gray-700">SMS</span>
                        <Toggle checked={smsNotif} onChange={setSmsNotif} label="Toggle SMS Notifications" />
                    </div>
                    <div className="bg-white p-4 rounded-xl flex justify-between items-center shadow-sm">
                        <span className="text-sm font-medium text-gray-700">App Push</span>
                        <Toggle checked={pushNotif} onChange={setPushNotif} label="Toggle App Push Notifications" />
                    </div>
                </div>
            </div>

            {/* Trip Management Preferences */}
            <div className="bg-indigo-50/50 p-6 rounded-3xl border border-indigo-100">
                <h3 className="font-bold text-gray-900 mb-4">Trip Management Preferences</h3>
                <div className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Default Cancellation Policy</label>
                        <div className="relative">
                            <select aria-label="Default Cancellation Policy" className="w-full appearance-none px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm text-gray-500 focus:ring-2 focus:ring-primary/20 outline-none">
                                <option>Default Cancellation Policy</option>
                            </select>
                            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Refund Policies</label>
                        <div className="relative">
                            <select aria-label="Refund Policies" className="w-full appearance-none px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm text-gray-500 focus:ring-2 focus:ring-primary/20 outline-none">
                                <option>Refund Policies</option>
                            </select>
                            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Reschedule Rules</label>
                        <div className="relative">
                            <select aria-label="Reschedule Rules" className="w-full appearance-none px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm text-gray-500 focus:ring-2 focus:ring-primary/20 outline-none">
                                <option>Reschedule Rules</option>
                            </select>
                            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Payment History */}
            <div className="bg-indigo-50/50 p-6 rounded-3xl border border-indigo-100 row-span-2">
                <h3 className="font-bold text-gray-900 mb-4">Payment History</h3>
                <div className="bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 border-b border-gray-100">
                            <tr>
                                <th className="p-3 text-xs font-medium text-gray-500">Date & Time</th>
                                <th className="p-3 text-xs font-medium text-gray-500">From</th>
                                <th className="p-3 text-xs font-medium text-gray-500">Trip</th>
                                <th className="p-3 text-xs font-medium text-gray-500">Amount</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {payments.map((row, i) => (
                                <tr key={i}>
                                    <td className="p-3 text-xs text-gray-600">{row.date}</td>
                                    <td className="p-3 text-xs text-gray-600">{row.from}</td>
                                    <td className="p-3 text-xs text-gray-600">{row.trip}</td>
                                    <td className="p-3 text-xs font-medium text-gray-900">{row.amount}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <button className="w-full mt-4 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200">
                    Download Statement
                </button>
            </div>

            {/* Privacy & Security */}
            <div className="bg-indigo-50/50 p-6 rounded-3xl border border-indigo-100 grid grid-cols-2 gap-6">
                <div>
                    <h3 className="font-bold text-gray-900 mb-4">Privacy & Security</h3>
                    <div className="space-y-3">
                        <div className="bg-white p-4 rounded-xl flex justify-between items-center shadow-sm">
                            <span className="text-sm font-medium text-gray-700">Account's Status</span>
                        </div>
                        <div className="bg-white p-4 rounded-xl flex justify-between items-center shadow-sm">
                            <span className="text-sm font-medium text-gray-700">Public/Private</span>
                            <Toggle checked={isPublic} onChange={setIsPublic} label="Toggle Public/Private" />
                        </div>
                        <div className="bg-white p-4 rounded-xl flex justify-between items-center shadow-sm">
                            <span className="text-sm font-medium text-gray-700">Active/Inactive</span>
                            <Toggle checked={isActive} onChange={setIsActive} label="Toggle Active/Inactive" />
                        </div>
                    </div>
                </div>
                <div>
                    <h3 className="font-bold text-gray-900 mb-4">Account's Data</h3>
                    <div className="space-y-3">
                        <button className="w-full py-3 bg-indigo-100 text-indigo-700 rounded-xl text-sm font-medium hover:bg-indigo-200 transition-colors flex items-center justify-center gap-2">
                            <Download className="w-4 h-4" />
                            Download Analytics
                        </button>
                        <button className="w-full py-3 bg-red-600 text-white rounded-xl text-sm font-medium hover:bg-red-700 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-red-200">
                            <Trash2 className="w-4 h-4" />
                            Delete Account
                        </button>
                    </div>
                </div>
            </div>

            {/* Platform Settings */}
            <div className="bg-indigo-50/50 p-6 rounded-3xl border border-indigo-100 col-span-2">
                <h3 className="font-bold text-gray-900 mb-4">Platform Settings</h3>
                <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Language Preference</label>
                        <div className="relative">
                            <select aria-label="Language Preference" className="w-full appearance-none px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm text-gray-500 focus:ring-2 focus:ring-primary/20 outline-none">
                                <option>English (US)</option>
                            </select>
                            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <div className="flex justify-between items-center mb-2">
                            <label className="text-sm font-medium text-gray-700">Dark/Light Mode</label>
                            <Toggle checked={darkMode} onChange={setDarkMode} label="Toggle Dark/Light Mode" />
                        </div>
                        <div className="relative">
                            <select aria-label="Customize UI Theme" className="w-full appearance-none px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm text-gray-500 focus:ring-2 focus:ring-primary/20 outline-none">
                                <option>Customize UI Theme</option>
                            </select>
                            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Floating Save Button */}
            <div className="fixed bottom-6 right-6 z-50">
                <button
                    onClick={handleSave}
                    disabled={saving}
                    className="flex items-center gap-2 bg-black text-white px-6 py-3 rounded-full font-bold shadow-xl hover:scale-105 transition-transform disabled:opacity-70 disabled:scale-100"
                >
                    {saving ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Save className="w-5 h-5" />}
                    Save Changes
                </button>
            </div>
        </div>
    )
}
