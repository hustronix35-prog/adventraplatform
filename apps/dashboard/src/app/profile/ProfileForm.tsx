'use client'

import { useState } from 'react'
import { updateOrganizerProfile } from '@/app/actions/organizer'
import { Upload, Loader2, Save } from 'lucide-react'
import { toast } from 'sonner'

export default function ProfileForm({ organizer }: { organizer: any }) {
    const [loading, setLoading] = useState(false)

    async function handleSubmit(formData: FormData) {
        setLoading(true)
        try {
            const result = await updateOrganizerProfile(formData)
            if (result.error) {
                toast.error(result.error)
            } else {
                toast.success('Profile updated successfully')
            }
        } catch (error) {
            toast.error('Something went wrong')
        } finally {
            setLoading(false)
        }
    }

    return (
        <form action={handleSubmit} className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm space-y-8">
            {/* Avatar */}
            <div className="flex flex-col items-center">
                <div className="w-24 h-24 bg-gray-100 rounded-full mb-4 relative overflow-hidden">
                    {organizer?.image ? (
                        <img src={organizer.image} alt="Profile" className="w-full h-full object-cover" />
                    ) : (
                        <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                            <span className="text-4xl">👤</span>
                        </div>
                    )}
                </div>
                <button type="button" className="text-indigo-600 text-sm font-medium hover:text-indigo-700">
                    Upload / Change Image
                </button>
            </div>

            {/* Personal Information */}
            <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Personal Information</h3>
                <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Full Name</label>
                        <input name="name" defaultValue={organizer?.name} type="text" placeholder="Full Name" className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:ring-2 focus:ring-primary/20 outline-none" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Email ID</label>
                        <input name="email" defaultValue={organizer?.email} readOnly type="email" placeholder="Email ID" className="w-full px-4 py-2.5 bg-gray-100 border border-gray-200 rounded-xl text-sm text-gray-500 cursor-not-allowed" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Contact Number</label>
                        <input name="phone" defaultValue={organizer?.phone} type="tel" placeholder="+91 - 0000000000" className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:ring-2 focus:ring-primary/20 outline-none" />
                    </div>
                </div>
            </div>

            {/* Agency Information */}
            <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Agency Information</h3>
                <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Registered Agency Name</label>
                        <input name="agencyName" defaultValue={organizer?.agencyName} type="text" placeholder="Agency Name" className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:ring-2 focus:ring-primary/20 outline-none" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Business ID / License No</label>
                        <input name="businessId" defaultValue={organizer?.businessId} type="text" placeholder="Business ID / License No" className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:ring-2 focus:ring-primary/20 outline-none" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">GST / Tax ID</label>
                        <input name="gstId" defaultValue={organizer?.gstId} type="text" placeholder="GST / Tax ID" className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:ring-2 focus:ring-primary/20 outline-none" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Years of experience</label>
                        <input name="experienceYears" defaultValue={organizer?.experienceYears} type="text" placeholder="Years of experience" className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:ring-2 focus:ring-primary/20 outline-none" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Office Location</label>
                        <input name="officeLocation" defaultValue={organizer?.officeLocation} type="text" placeholder="Office Location" className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:ring-2 focus:ring-primary/20 outline-none" />
                    </div>
                </div>
            </div>

            {/* Website / Social Links */}
            <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Website / Social Links</h3>
                <div className="grid grid-cols-3 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Website</label>
                        <input name="website" defaultValue={organizer?.website} type="text" placeholder="Website Link" className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:ring-2 focus:ring-primary/20 outline-none" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">LinkedIn</label>
                        <input name="linkedin" defaultValue={organizer?.linkedin} type="text" placeholder="LinkedIn Link" className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:ring-2 focus:ring-primary/20 outline-none" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Instagram</label>
                        <input name="instagram" defaultValue={organizer?.instagram} type="text" placeholder="Instagram Link" className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:ring-2 focus:ring-primary/20 outline-none" />
                    </div>
                </div>
            </div>

            {/* Banking & Payment Details */}
            <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Banking & Payment Details</h3>
                <div className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Account Holder's Name</label>
                        <input name="accountHolderName" defaultValue={organizer?.accountHolderName} type="text" placeholder="Account Holder's Name" className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:ring-2 focus:ring-primary/20 outline-none" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Bank Name</label>
                        <input name="bankName" defaultValue={organizer?.bankName} type="text" placeholder="Bank Name" className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:ring-2 focus:ring-primary/20 outline-none" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Bank Account Number</label>
                        <input name="accountNumber" defaultValue={organizer?.accountNumber} type="text" placeholder="Bank Account Number" className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:ring-2 focus:ring-primary/20 outline-none" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">IFSC / SWIFT Code</label>
                        <input name="ifscCode" defaultValue={organizer?.ifscCode} type="text" placeholder="IFSC / SWIFT Code" className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:ring-2 focus:ring-primary/20 outline-none" />
                    </div>
                </div>
            </div>

            <div className="flex justify-end">
                <button
                    type="submit"
                    disabled={loading}
                    className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-medium hover:bg-primary/90 transition-colors shadow-lg shadow-primary/30 disabled:opacity-50"
                >
                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
                    Save Changes
                </button>
            </div>
        </form>
    )
}
