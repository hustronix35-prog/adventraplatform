'use client';

import { useState, useEffect } from 'react';
import { Plus, Search, Filter, AlertCircle, MapPin } from 'lucide-react';
import Link from 'next/link';
import TripList from './TripList';
import TripDetails from './TripDetails';

interface TripsClientProps {
    trips: any[];
    error?: string;
}

export default function TripsClient({ trips, error }: TripsClientProps) {
    const [selectedTripId, setSelectedTripId] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState('');

    // Select the first trip by default if available
    useEffect(() => {
        if (trips && trips.length > 0 && !selectedTripId) {
            setSelectedTripId(trips[0].id);
        }
    }, [trips, selectedTripId]);

    const filteredTrips = trips?.filter(trip =>
        trip.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        trip.location.toLowerCase().includes(searchQuery.toLowerCase())
    ) || [];

    const selectedTrip = trips?.find(t => t.id === selectedTripId);

    if (error) {
        return (
            <div className="bg-red-50 border border-red-200 rounded-2xl p-8 text-center">
                <div className="flex justify-center mb-4">
                    <AlertCircle className="w-12 h-12 text-red-500" />
                </div>
                <h3 className="text-lg font-semibold text-red-900 mb-2">Failed to load trips</h3>
                <p className="text-red-600 max-w-md mx-auto">{error}</p>
            </div>
        );
    }

    if (!trips || trips.length === 0) {
        return (
            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-12 text-center">
                <div className="flex justify-center mb-4">
                    <MapPin className="w-12 h-12 text-gray-400" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No trips found</h3>
                <p className="text-gray-500 mb-6">Get started by creating your first travel package.</p>
                <Link href="/trips/new" className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-medium hover:bg-primary/90 transition-colors">
                    <Plus className="w-5 h-5" />
                    Create New Trip
                </Link>
            </div>
        );
    }

    return (
        <div className="flex h-[calc(100vh-140px)] gap-6">
            {/* Sidebar List */}
            <div className="w-[350px] flex flex-col gap-4 flex-shrink-0">
                <div className="flex items-center gap-2">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search trips..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                        />
                    </div>
                    <Link
                        href="/trips/new"
                        className="p-2 bg-primary text-white rounded-xl hover:bg-primary/90 transition-colors shadow-sm"
                        title="Create New Trip"
                    >
                        <Plus className="w-5 h-5" />
                    </Link>
                </div>

                <div className="flex-1 overflow-y-auto pr-2 -mr-2">
                    <TripList
                        trips={filteredTrips}
                        selectedTripId={selectedTripId}
                        onSelectTrip={setSelectedTripId}
                    />
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 min-w-0">
                {selectedTrip ? (
                    <TripDetails trip={selectedTrip} />
                ) : (
                    <div className="h-full flex items-center justify-center bg-gray-50 rounded-2xl border border-gray-100 border-dashed">
                        <p className="text-gray-400">Select a trip to view details</p>
                    </div>
                )}
            </div>
        </div>
    );
}
