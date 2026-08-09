'use client';

import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { createTrip, updateTrip } from '@/app/actions/trips';
import { Trip } from '@/generated/client_v2';
import { Calendar, MapPin, DollarSign, FileText, Image as ImageIcon, List, CheckCircle2, AlertCircle, Save, ArrowRight, ArrowLeft, Users, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import DynamicArrayInput from '@/components/ui/DynamicArrayInput';

interface TripCreationFormProps {
    trip?: Trip;
}

export default function TripCreationForm({ trip }: TripCreationFormProps) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [activeTab, setActiveTab] = useState('info');

    // Helper to safe parse JSON
    const safeParse = (json: string | null | undefined, fallback: any[]) => {
        if (!json) return fallback;
        try {
            const parsed = JSON.parse(json);
            return Array.isArray(parsed) ? parsed : fallback;
        } catch {
            return fallback;
        }
    };

    const [highlights, setHighlights] = useState<string[]>(safeParse(trip?.highlights, []));
    const [inclusions, setInclusions] = useState<string[]>(safeParse(trip?.inclusions, []));
    const [exclusions, setExclusions] = useState<string[]>(safeParse(trip?.exclusions, []));
    const [gallery, setGallery] = useState<string[]>(safeParse(trip?.gallery, []));
    const [activities, setActivities] = useState<string[]>(safeParse(trip?.activities, []));

    // We need to keep these synced with hidden inputs or simple state handling 
    // The component below renders a hidden input with the JSON string value, so standard FormData works!

    const tabs = [
        { id: 'info', label: 'Trip Information', icon: FileText },
        { id: 'details', label: 'Details & Guide', icon: Users },
        { id: 'itinerary', label: 'Itinerary', icon: List },
        { id: 'requirements', label: 'Requirements', icon: CheckCircle2 },
        { id: 'places', label: 'Places of Interest', icon: MapPin },
        { id: 'pricing', label: 'Pricing', icon: DollarSign },
        { id: 'photos', label: 'Photos', icon: ImageIcon },
    ];

    async function handleSubmit(formData: FormData) {
        setLoading(true);
        setError(null);

        try {
            const result = trip
                ? await updateTrip(trip.id, formData)
                : await createTrip(formData);

            if (result.success) {
                router.push('/trips');
                router.refresh();
            } else {
                setError(result.error || 'Something went wrong');
            }
        } catch (e) {
            setError('An unexpected error occurred');
        } finally {
            setLoading(false);
        }
    }

    return (
        <form action={handleSubmit} className="flex h-[calc(100vh-140px)] gap-6">
            {/* Sidebar Navigation */}
            <div className="w-64 flex-shrink-0 flex flex-col gap-2">
                {tabs.map((tab) => {
                    const Icon = tab.icon;
                    return (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => setActiveTab(tab.id)}
                            className={cn(
                                "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all text-left",
                                activeTab === tab.id
                                    ? "bg-primary text-white shadow-md shadow-primary/20"
                                    : "bg-white text-gray-600 hover:bg-gray-50 border border-transparent hover:border-gray-200"
                            )}
                        >
                            <Icon className="w-4 h-4" />
                            {tab.label}
                        </button>
                    );
                })}

                <div className="mt-auto pt-6 border-t border-gray-100">
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full flex items-center justify-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-medium hover:bg-primary/90 transition-colors shadow-lg shadow-primary/30 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? (
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                            <>
                                <Save className="w-4 h-4" />
                                {trip ? 'Update Trip' : 'Create Trip'}
                            </>
                        )}
                    </button>
                    {error && (
                        <div className="mt-4 p-3 bg-red-50 text-red-600 text-sm rounded-lg flex items-start gap-2">
                            <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                            {error}
                        </div>
                    )}
                </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-y-auto p-8">
                {/* Trip Information Tab */}
                <div className={cn("space-y-8", activeTab === 'info' ? "block" : "hidden")}>
                    <div className="grid grid-cols-2 gap-6">
                        <div className="col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Trip Name</label>
                            <input
                                type="text"
                                name="title"
                                defaultValue={trip?.title}
                                required
                                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-gray-900"
                                placeholder="e.g. Everest Base Camp Trek"
                            />
                        </div>

                        <div>
                            <label htmlFor="startDate" className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
                            <input
                                id="startDate"
                                type="date"
                                name="startDate"
                                defaultValue={trip?.startDate ? new Date(trip.startDate).toISOString().split('T')[0] : ''}
                                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-gray-900"
                            />
                        </div>

                        <div>
                            <label htmlFor="endDate" className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
                            <input
                                id="endDate"
                                type="date"
                                name="endDate"
                                defaultValue={trip?.endDate ? new Date(trip.endDate).toISOString().split('T')[0] : ''}
                                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-gray-900"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Capacity</label>
                            <input
                                type="number"
                                name="capacity"
                                defaultValue={trip?.capacity || ''}
                                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-gray-900"
                                placeholder="Max guests"
                            />
                        </div>

                        <div>
                            <label htmlFor="difficulty" className="block text-sm font-medium text-gray-700 mb-1">Difficulty</label>
                            <select
                                id="difficulty"
                                name="difficulty"
                                defaultValue={trip?.difficulty || 'Moderate'}
                                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-gray-900"
                            >
                                <option value="Easy">Easy</option>
                                <option value="Moderate">Moderate</option>
                                <option value="Difficult">Difficult</option>
                                <option value="Extreme">Extreme</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Starting Location</label>
                            <input
                                type="text"
                                name="startingLocation"
                                defaultValue={trip?.startingLocation || ''}
                                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-gray-900"
                                placeholder="e.g. Kathmandu"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Return Location</label>
                            <input
                                type="text"
                                name="returnLocation"
                                defaultValue={trip?.returnLocation || ''}
                                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-gray-900"
                                placeholder="e.g. Kathmandu"
                            />
                        </div>
                    </div>
                </div>

                {/* Details & Guide Tab */}
                <div className={cn("space-y-8", activeTab === 'details' ? "block" : "hidden")}>
                    <div className="grid grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Best Time</label>
                            <input
                                type="text"
                                name="bestTime"
                                defaultValue={trip?.bestTime || ''}
                                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-gray-900"
                                placeholder="e.g. Oct - Dec"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Accommodation</label>
                            <input
                                type="text"
                                name="accommodation"
                                defaultValue={trip?.accommodation || ''}
                                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-gray-900"
                                placeholder="e.g. Teahouses, Camping"
                            />
                        </div>

                        <div className="col-span-2">
                            <DynamicArrayInput
                                label="Activities"
                                values={activities}
                                onChange={setActivities}
                                placeholder="e.g. Hiking, Rafting"
                            />
                            <input type="hidden" name="activities" value={JSON.stringify(activities)} />
                        </div>

                        <div className="col-span-2 border-t border-gray-100 pt-6 mt-2">
                            <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                                <User className="w-4 h-4" />
                                Tour Guide Details
                            </h3>
                            <div className="grid grid-cols-2 gap-6">
                                <div className="col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Guide Bio / Details</label>
                                    <textarea
                                        name="tourGuideDetails"
                                        defaultValue={trip?.tourGuideDetails || ''}
                                        rows={3}
                                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none text-gray-900"
                                        placeholder="Experienced guide with 10+ years..."
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Guide Photo URL</label>
                                    <input
                                        type="url"
                                        name="tourGuidePhoto"
                                        defaultValue={trip?.tourGuidePhoto || ''}
                                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-gray-900"
                                        placeholder="https://..."
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                            <textarea
                                name="description"
                                defaultValue={trip?.description}
                                rows={4}
                                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none text-gray-900"
                                placeholder="Detailed description of the trip..."
                            />
                        </div>

                        <div className="col-span-2">
                            <DynamicArrayInput
                                label="Highlights"
                                values={highlights}
                                onChange={setHighlights}
                                placeholder="e.g. Visit the ancient temple"
                            />
                            {/* Hidden input for FormData */}
                            <input type="hidden" name="highlights" value={JSON.stringify(highlights)} />
                        </div>

                        <div className="col-span-2 flex gap-6">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    name="isPrivate"
                                    defaultChecked={trip?.isPrivate}
                                    className="w-4 h-4 text-primary rounded border-gray-300 focus:ring-primary"
                                />
                                <span className="text-sm font-medium text-gray-700">Private Trip</span>
                            </label>

                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    name="isTest"
                                    defaultChecked={trip?.isTest}
                                    className="w-4 h-4 text-primary rounded border-gray-300 focus:ring-primary"
                                />
                                <span className="text-sm font-medium text-gray-700">Test Trip</span>
                            </label>
                        </div>
                    </div>
                </div>

                {/* Itinerary Tab */}
                <div className={cn("space-y-8", activeTab === 'itinerary' ? "block" : "hidden")}>
                    <div>
                        <label htmlFor="itinerary" className="block text-sm font-medium text-gray-700 mb-1">Itinerary (JSON Array)</label>
                        <p className="text-xs text-gray-500 mb-2">Format: {'`[{ "day": 1, "title": "Arrival", "description": "..." }]`'}</p>
                        <textarea
                            id="itinerary"
                            name="itinerary"
                            defaultValue={trip?.itinerary || '[]'}
                            rows={15}
                            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-mono text-sm text-gray-900"
                        />
                    </div>

                    <div>
                        <label htmlFor="route" className="block text-sm font-medium text-gray-700 mb-1">Route Points (JSON Array)</label>
                        <p className="text-xs text-gray-500 mb-2">Format: {'`[{ "title": "Point A", "description": "..." }]`'}</p>
                        <textarea
                            id="route"
                            name="route"
                            defaultValue={trip?.route || '[]'}
                            rows={10}
                            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-mono text-sm text-gray-900"
                        />
                    </div>
                </div>

                {/* Requirements Tab */}
                <div className={cn("space-y-8", activeTab === 'requirements' ? "block" : "hidden")}>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Requirements & Information</label>
                        <textarea
                            name="requirements"
                            defaultValue={trip?.requirements || ''}
                            rows={10}
                            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-gray-900"
                            placeholder="Gear list, visa info, etc."
                        />
                    </div>

                    <div>
                        <label htmlFor="cancellationPolicy" className="block text-sm font-medium text-gray-700 mb-1">Cancellation Policy</label>
                        <textarea
                            id="cancellationPolicy"
                            name="cancellationPolicy"
                            defaultValue={trip?.cancellationPolicy || ''}
                            rows={5}
                            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-gray-900"
                        />
                    </div>

                    <div>
                        <label htmlFor="termsAndConditions" className="block text-sm font-medium text-gray-700 mb-1">Terms and Conditions</label>
                        <textarea
                            id="termsAndConditions"
                            name="termsAndConditions"
                            defaultValue={trip?.termsAndConditions || ''}
                            rows={5}
                            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-gray-900"
                        />
                    </div>
                </div>

                {/* Places of Interest Tab */}
                <div className={cn("space-y-8", activeTab === 'places' ? "block" : "hidden")}>
                    <div>
                        <label htmlFor="placesOfInterest" className="block text-sm font-medium text-gray-700 mb-1">Places of Interest (JSON Array)</label>
                        <p className="text-xs text-gray-500 mb-2">Format: {'`[{ "title": "Place Name", "image": "url" }]`'}</p>
                        <textarea
                            id="placesOfInterest"
                            name="placesOfInterest"
                            defaultValue={trip?.placesOfInterest || '[]'}
                            rows={10}
                            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-mono text-sm text-gray-900"
                        />
                    </div>
                </div>

                {/* Pricing Tab */}
                <div className={cn("space-y-8", activeTab === 'pricing' ? "block" : "hidden")}>
                    <div className="grid grid-cols-2 gap-6">
                        <div>
                            <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-1">Base Price</label>
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">$</span>
                                <input
                                    id="price"
                                    type="number"
                                    name="price"
                                    defaultValue={trip?.price || 0}
                                    className="w-full pl-8 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-gray-900"
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="platformFee" className="block text-sm font-medium text-gray-700 mb-1">Platform Fee (%)</label>
                            <input
                                id="platformFee"
                                type="number"
                                step="0.01"
                                name="platformFee"
                                defaultValue={trip?.platformFee || 0}
                                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-gray-900"
                            />
                        </div>

                        <div>
                            <label htmlFor="discountAmount" className="block text-sm font-medium text-gray-700 mb-1">Discount Amount</label>
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">$</span>
                                <input
                                    id="discountAmount"
                                    type="number"
                                    name="discountAmount"
                                    defaultValue={trip?.discountAmount || 0}
                                    className="w-full pl-8 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-gray-900"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Inclusions / Exclusions - Part of Pricing Tab */}
                    <div className="grid grid-cols-2 gap-6">
                        <div>
                            <DynamicArrayInput
                                label="Inclusions"
                                values={inclusions}
                                onChange={setInclusions}
                                placeholder="e.g. All Meals, Permits"
                            />
                            <input type="hidden" name="inclusions" value={JSON.stringify(inclusions)} />
                        </div>
                        <div>
                            <DynamicArrayInput
                                label="Exclusions"
                                values={exclusions}
                                onChange={setExclusions}
                                placeholder="e.g. Personal Expenses, Flights"
                            />
                            <input type="hidden" name="exclusions" value={JSON.stringify(exclusions)} />
                        </div>
                    </div>
                </div>

                {/* Photos Tab */}
                <div className={cn("space-y-8", activeTab === 'photos' ? "block" : "hidden")}>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Main Image URL</label>
                        <input
                            type="url"
                            name="image"
                            defaultValue={trip?.image || ''}
                            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-gray-900"
                            placeholder="https://..."
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Route Map Image URL</label>
                        <input
                            type="url"
                            name="routeImage"
                            defaultValue={trip?.routeImage || ''}
                            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-gray-900"
                            placeholder="https://..."
                        />
                    </div>

                    <div>
                        <DynamicArrayInput
                            label="Gallery Images"
                            values={gallery}
                            onChange={setGallery}
                            placeholder="https://..."
                            type="url"
                        />
                        <input type="hidden" name="gallery" value={JSON.stringify(gallery)} />
                    </div>
                </div>
            </div>
        </form>
    );
}
