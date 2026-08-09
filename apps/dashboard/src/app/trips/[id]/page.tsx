import { getTrip } from '@/app/actions/trips'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { MapPin, Calendar, Users, DollarSign, Clock, Mountain, AlertCircle, Edit, ArrowLeft } from 'lucide-react'

interface TripDetailsPageProps {
    params: Promise<{
        id: string
    }>
}

export default async function TripDetailsPage(props: TripDetailsPageProps) {
    const params = await props.params;
    const { data: trip, success } = await getTrip(params.id)

    if (!success || !trip) {
        notFound()
    }

    return (
        <div className="max-w-5xl mx-auto space-y-8">
            {/* Back Button */}
            <Link href="/trips" className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-900 transition-colors">
                <ArrowLeft className="w-4 h-4" />
                Back to Trips
            </Link>

            {/* Header */}
            <div className="flex justify-between items-start">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">{trip.title}</h1>
                    <div className="flex items-center gap-2 text-gray-500 mt-2">
                        <MapPin className="w-4 h-4" />
                        <span>{trip.location}</span>
                        <span className="mx-2">•</span>
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${trip.status === 'active'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-gray-100 text-gray-700'
                            }`}>
                            {trip.status === 'active' ? 'Active' : 'Draft'}
                        </span>
                    </div>
                </div>
                <Link
                    href={`/trips/${trip.id}/edit`}
                    className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors"
                >
                    <Edit className="w-4 h-4" />
                    Edit Trip
                </Link>
            </div>

            {/* Main Image */}
            <div className="relative h-[400px] w-full rounded-2xl overflow-hidden bg-gray-100">
                {trip.image ? (
                    <Image
                        src={trip.image}
                        alt={trip.title}
                        fill
                        className="object-cover"
                        priority
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                        <MapPin className="w-12 h-12 opacity-50" />
                    </div>
                )}
            </div>

            {/* Grid Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column - Main Info */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Description */}
                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                        <h2 className="text-xl font-bold text-gray-900 mb-4">About this Trip</h2>
                        <p className="text-gray-600 leading-relaxed whitespace-pre-line">
                            {trip.description}
                        </p>
                    </div>

                    {/* Itinerary (if available) */}
                    {trip.itinerary && (
                        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                            <h2 className="text-xl font-bold text-gray-900 mb-4">Itinerary</h2>
                            <div className="prose max-w-none text-gray-600">
                                {trip.itinerary}
                            </div>
                        </div>
                    )}
                </div>

                {/* Right Column - Key Details */}
                <div className="space-y-6">
                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm space-y-6">
                        <h2 className="text-lg font-bold text-gray-900">Key Details</h2>

                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3 text-gray-600">
                                    <DollarSign className="w-5 h-5 text-gray-400" />
                                    <span>Price</span>
                                </div>
                                <span className="font-bold text-gray-900">${trip.price}</span>
                            </div>

                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3 text-gray-600">
                                    <Clock className="w-5 h-5 text-gray-400" />
                                    <span>Duration</span>
                                </div>
                                <span className="font-medium text-gray-900">{trip.duration}</span>
                            </div>

                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3 text-gray-600">
                                    <Calendar className="w-5 h-5 text-gray-400" />
                                    <span>Days</span>
                                </div>
                                <span className="font-medium text-gray-900">{trip.durationDays} Days</span>
                            </div>

                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3 text-gray-600">
                                    <Mountain className="w-5 h-5 text-gray-400" />
                                    <span>Difficulty</span>
                                </div>
                                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${trip.difficulty === 'Easy' ? 'bg-green-100 text-green-700' :
                                    trip.difficulty === 'Moderate' ? 'bg-yellow-100 text-yellow-700' :
                                        'bg-red-100 text-red-700'
                                    }`}>
                                    {trip.difficulty}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Stats */}
                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                        <h2 className="text-lg font-bold text-gray-900 mb-4">Statistics</h2>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 bg-gray-50 rounded-xl text-center">
                                <div className="text-2xl font-bold text-primary">{trip.bookings?.length || 0}</div>
                                <div className="text-xs text-gray-500 mt-1">Total Bookings</div>
                            </div>
                            <div className="p-4 bg-gray-50 rounded-xl text-center">
                                <div className="text-2xl font-bold text-primary">{trip.reviewCount || 0}</div>
                                <div className="text-xs text-gray-500 mt-1">Reviews</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
