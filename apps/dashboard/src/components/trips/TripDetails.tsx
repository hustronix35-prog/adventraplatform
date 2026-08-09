'use client';

import { Edit, Trash2, MapPin, Star, Calendar, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { deleteTrip } from "@/app/actions/trips";
import { toggleTripStatus } from "@/app/actions/admin";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import TripTabs from "./TripTabs";
import TripOverview from "./TripOverview";
import RouteTab from "./RouteTab";
import ItineraryTab from "./ItineraryTab";
import RequirementsTab from "./RequirementsTab";
import PlacesOfInterest from "./PlacesOfInterest";

interface TripDetailsProps {
    trip: any; // Using any for simplicity as the full Trip type is complex
}

export default function TripDetails({ trip }: TripDetailsProps) {
    if (!trip) return null;

    const highlights = JSON.parse(trip.highlights ?? "[]");
    const itinerary = JSON.parse(trip.itinerary ?? "[]");
    const inclusions = JSON.parse(trip.inclusions ?? "[]");
    const exclusions = JSON.parse(trip.exclusions ?? "[]");
    const placesOfInterest = JSON.parse(trip.placesOfInterest ?? "[]");
    const route = JSON.parse(trip.route ?? "[]");

    return (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden h-full flex flex-col">
            {/* Header Image */}
            <div className="relative h-48 w-full bg-gray-100 flex-shrink-0">
                {trip.image ? (
                    <Image
                        src={trip.image}
                        alt={trip.title}
                        fill
                        className="object-cover"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                        <MapPin className="w-12 h-12 opacity-50" />
                    </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                <div className="absolute bottom-4 left-6 text-white">
                    <h1 className="text-2xl font-bold mb-1">{trip.title}</h1>
                    <div className="flex items-center gap-4 text-sm text-white/90">
                        <span className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {trip.location}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                            {trip.rating} ({trip.reviews} reviews)
                        </span>
                    </div>
                </div>

                <div className="absolute top-4 right-4 flex gap-2">
                    <button
                        onClick={async () => {
                            const result = await toggleTripStatus(trip.id, trip.status);
                            if (result.success) {
                                toast.success(`Trip marks as ${trip.status === 'active' ? 'Draft' : 'Active'}`);
                            } else {
                                toast.error("Failed to update status");
                            }
                        }}
                        className={`px-3 py-1.5 rounded-full text-xs font-bold backdrop-blur-md transition-all ${trip.status === 'active'
                            ? "bg-green-500/20 text-white border border-green-400/30 hover:bg-green-500/30"
                            : "bg-yellow-500/20 text-white border border-yellow-400/30 hover:bg-yellow-500/30"
                            }`}
                    >
                        {trip.status === 'active' ? 'ACTIVE' : 'DRAFT'}
                    </button>
                    <div className="w-px h-6 bg-white/20 mx-1 self-center" />
                    <Link
                        href={`/trips/${trip.id}/edit`}
                        className="p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/30 transition-colors"
                    >
                        <Edit className="w-4 h-4" />
                    </Link>
                    <button
                        onClick={async () => {
                            if (window.confirm('Are you sure you want to delete this trip?')) {
                                await deleteTrip(trip.id);
                            }
                        }}
                        className="p-2 bg-white/20 backdrop-blur-md rounded-full text-red-100 hover:bg-red-500/50 transition-colors"
                        aria-label="Delete trip"
                        title="Delete trip"
                    >
                        <Trash2 className="w-4 h-4" />
                    </button>
                </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6">
                <div className="flex gap-8 mb-8 pb-8 border-b border-gray-100">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                            <Calendar className="w-5 h-5" />
                        </div>
                        <div>
                            <p className="text-xs text-gray-500 font-medium">Duration</p>
                            <p className="text-sm font-bold text-gray-900">{trip.duration}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-green-50 text-green-600 rounded-lg">
                            <Users className="w-5 h-5" />
                        </div>
                        <div>
                            <p className="text-xs text-gray-500 font-medium">Bookings</p>
                            <p className="text-sm font-bold text-gray-900">{trip.bookings?.length || 0}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3 ml-auto">
                        <div className="text-right">
                            <p className="text-xs text-gray-500 font-medium">Price per person</p>
                            <p className="text-2xl font-bold text-primary">${trip.price}</p>
                        </div>
                    </div>
                </div>

                <TripTabs
                    overview={
                        <TripOverview
                            description={trip.description}
                            highlights={highlights}
                            inclusions={inclusions}
                            exclusions={exclusions}
                            bestTime={trip.bestTime}
                            tripType={trip.tripType}
                            summitHeight={trip.summitHeight}
                            region={trip.region}
                        />
                    }
                    route={
                        <RouteTab
                            route={route}
                            routeImage={trip.routeImage}
                        />
                    }
                    itinerary={
                        <ItineraryTab itinerary={itinerary} />
                    }
                    requirements={
                        <RequirementsTab requirements={trip.requirements ?? ""} />
                    }
                    placesOfInterest={
                        <PlacesOfInterest places={placesOfInterest} />
                    }
                />
            </div>
        </div>
    );
}
