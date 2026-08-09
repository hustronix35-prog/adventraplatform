'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createTrip, updateTrip } from '@/app/actions/trips'
import { Loader2, Save, X } from 'lucide-react'

interface TripFormProps {
    trip?: any
    isEditing?: boolean
}

export default function TripForm({ trip, isEditing = false }: TripFormProps) {
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault()
        setLoading(true)
        setError('')

        const formData = new FormData(event.currentTarget)

        try {
            const result = isEditing && trip
                ? await updateTrip(trip.id, formData)
                : await createTrip(formData)

            if (result.success) {
                router.push('/trips')
                router.refresh()
            } else {
                setError(result.error || 'Something went wrong')
            }
        } catch (e) {
            setError('An unexpected error occurred')
        } finally {
            setLoading(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <div className="space-y-4">
                <div>
                    <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">Trip Title</label>
                    <input
                        type="text"
                        name="title"
                        id="title"
                        required
                        defaultValue={trip?.title}
                        className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                        placeholder="e.g. Everest Base Camp Trek"
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                        <input
                            type="text"
                            name="location"
                            id="location"
                            required
                            defaultValue={trip?.location}
                            className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                            placeholder="e.g. Nepal"
                        />
                    </div>
                    <div>
                        <label htmlFor="duration" className="block text-sm font-medium text-gray-700 mb-1">Duration</label>
                        <input
                            type="text"
                            name="duration"
                            id="duration"
                            required
                            defaultValue={trip?.duration}
                            className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                            placeholder="e.g. 14 Days"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-1">Price ($)</label>
                        <input
                            type="number"
                            name="price"
                            id="price"
                            required
                            defaultValue={trip?.price}
                            className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                            placeholder="e.g. 1499"
                        />
                    </div>
                    <div>
                        <label htmlFor="image" className="block text-sm font-medium text-gray-700 mb-1">Main Image URL</label>
                        <input
                            type="url"
                            name="image"
                            id="image"
                            defaultValue={trip?.image}
                            className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                            placeholder="https://..."
                        />
                    </div>
                </div>

                <div>
                    <label htmlFor="gallery" className="block text-sm font-medium text-gray-700 mb-1">Gallery Images (comma separated URLs)</label>
                    <textarea
                        name="gallery"
                        id="gallery"
                        rows={3}
                        defaultValue={trip?.gallery ? JSON.parse(trip.gallery).join(',\n') : ''}
                        className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-mono text-sm"
                        placeholder="https://image1.jpg,&#10;https://image2.jpg"
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="highlights" className="block text-sm font-medium text-gray-700 mb-1">Highlights (JSON array)</label>
                        <textarea
                            name="highlights"
                            id="highlights"
                            rows={4}
                            defaultValue={trip?.highlights || '[]'}
                            className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-mono text-sm"
                            placeholder='["Highlight 1", "Highlight 2"]'
                        />
                    </div>
                    <div>
                        <label htmlFor="route" className="block text-sm font-medium text-gray-700 mb-1">Route (JSON array)</label>
                        <textarea
                            name="route"
                            id="route"
                            rows={4}
                            defaultValue={trip?.route || '[]'}
                            className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-mono text-sm"
                            placeholder='[{"title": "Point A", "description": "..."}]'
                        />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="inclusions" className="block text-sm font-medium text-gray-700 mb-1">Inclusions (JSON array)</label>
                        <textarea
                            name="inclusions"
                            id="inclusions"
                            rows={4}
                            defaultValue={trip?.inclusions || '[]'}
                            className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-mono text-sm"
                            placeholder='["Breakfast", "Guide"]'
                        />
                    </div>
                    <div>
                        <label htmlFor="exclusions" className="block text-sm font-medium text-gray-700 mb-1">Exclusions (JSON array)</label>
                        <textarea
                            name="exclusions"
                            id="exclusions"
                            rows={4}
                            defaultValue={trip?.exclusions || '[]'}
                            className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-mono text-sm"
                            placeholder='["Flights", "Personal Expenses"]'
                        />
                    </div>
                </div>

                <div>
                    <label htmlFor="placesOfInterest" className="block text-sm font-medium text-gray-700 mb-1">Places of Interest (JSON array)</label>
                    <textarea
                        name="placesOfInterest"
                        id="placesOfInterest"
                        rows={4}
                        defaultValue={trip?.placesOfInterest || '[]'}
                        className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-mono text-sm"
                        placeholder='[{"name": "Place 1", "image": "url", "rating": 4.5}]'
                    />
                </div>

                <div>
                    <label htmlFor="requirements" className="block text-sm font-medium text-gray-700 mb-1">Requirements / Info</label>
                    <textarea
                        name="requirements"
                        id="requirements"
                        rows={6}
                        defaultValue={trip?.requirements || ''}
                        className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                        placeholder="Markdown or text content for requirements tab..."
                    />
                </div>

                <div>
                    <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <textarea
                        name="description"
                        id="description"
                        rows={4}
                        required
                        defaultValue={trip?.description}
                        className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                        placeholder="Describe the trip..."
                    />
                </div>

                <div>
                    <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                    <select
                        name="status"
                        id="status"
                        defaultValue={trip?.status || 'draft'}
                        className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all bg-white"
                    >
                        <option value="draft">Draft</option>
                        <option value="active">Active</option>
                    </select>
                </div>
            </div>

            {error && (
                <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg">
                    {error}
                </div>
            )}

            <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                <button
                    type="button"
                    onClick={() => router.back()}
                    className="px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-xl font-medium transition-colors"
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    disabled={loading}
                    className="flex items-center gap-2 px-6 py-2 bg-primary text-white rounded-xl font-medium hover:bg-primary/90 transition-colors disabled:opacity-50"
                >
                    {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                    {isEditing ? 'Update Trip' : 'Create Trip'}
                </button>
            </div>
        </form>
    )
}
