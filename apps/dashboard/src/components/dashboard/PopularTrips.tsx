import { Star } from 'lucide-react';
import Image from 'next/image';

interface PopularTripsProps {
    trips: {
        id: string;
        title: string;
        image: string;
        sales: number;
        rating: number;
    }[];
}

export default function PopularTrips({ trips }: PopularTripsProps) {
    return (
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-gray-900">Popular Trips</h3>
                <button className="text-sm text-primary font-medium hover:underline">View All</button>
            </div>
            <div className="space-y-4">
                {trips.length === 0 ? (
                    <p className="text-gray-500 text-sm text-center py-4">No trips found.</p>
                ) : (
                    trips.map((trip) => (
                        <div key={trip.id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer">
                            <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 relative">
                                <Image src={trip.image} alt={trip.title} fill className="object-cover" />
                            </div>
                            <div className="flex-1">
                                <h4 className="font-semibold text-gray-900 text-sm mb-1">{trip.title}</h4>
                                <div className="flex items-center gap-1 text-xs text-gray-500">
                                    <span className="font-medium text-gray-900">{trip.sales}</span> bookings
                                </div>
                            </div>
                            <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-lg">
                                <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                                <span className="text-xs font-bold text-yellow-700">{trip.rating}</span>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
