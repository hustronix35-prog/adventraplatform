import { MapPin, Calendar, ChevronRight } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface Trip {
    id: string;
    title: string;
    location: string;
    duration: string | null;
    price: number;
    image: string | null;
    status: string;
}

interface TripListProps {
    trips: Trip[];
    selectedTripId: string | null;
    onSelectTrip: (id: string) => void;
}

export default function TripList({ trips, selectedTripId, onSelectTrip }: TripListProps) {
    return (
        <div className="space-y-3">
            {trips.map((trip) => (
                <div
                    key={trip.id}
                    onClick={() => onSelectTrip(trip.id)}
                    className={cn(
                        "group relative p-3 rounded-xl border transition-all cursor-pointer hover:shadow-md",
                        selectedTripId === trip.id
                            ? "bg-white border-primary shadow-md ring-1 ring-primary/20"
                            : "bg-white border-gray-100 hover:border-gray-200"
                    )}
                >
                    <div className="flex gap-3">
                        <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100">
                            {trip.image ? (
                                <Image
                                    src={trip.image}
                                    alt={trip.title}
                                    fill
                                    className="object-cover"
                                />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-gray-400">
                                    <MapPin className="w-6 h-6" />
                                </div>
                            )}
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className="flex justify-between items-start mb-1">
                                <h3 className={cn(
                                    "font-semibold text-sm truncate pr-2 transition-colors",
                                    selectedTripId === trip.id ? "text-primary" : "text-gray-900"
                                )}>
                                    {trip.title}
                                </h3>
                                <span className={cn(
                                    "px-2 py-0.5 rounded-full text-[10px] font-medium border",
                                    trip.status === 'active'
                                        ? "bg-green-50 text-green-700 border-green-100"
                                        : "bg-gray-50 text-gray-600 border-gray-100"
                                )}>
                                    {trip.status === 'active' ? 'Active' : 'Draft'}
                                </span>
                            </div>

                            <div className="space-y-1">
                                <div className="flex items-center gap-1.5 text-xs text-gray-500">
                                    <MapPin className="w-3.5 h-3.5" />
                                    <span className="truncate">{trip.location}</span>
                                </div>
                                <div className="flex items-center gap-1.5 text-xs text-gray-500">
                                    <Calendar className="w-3.5 h-3.5" />
                                    <span>{trip.duration}</span>
                                </div>
                            </div>
                        </div>

                        <div className={cn(
                            "absolute right-3 top-1/2 -translate-y-1/2 opacity-0 transition-all",
                            selectedTripId === trip.id ? "opacity-100 translate-x-0" : "group-hover:opacity-100 group-hover:translate-x-0 translate-x-2"
                        )}>
                            <ChevronRight className={cn(
                                "w-5 h-5",
                                selectedTripId === trip.id ? "text-primary" : "text-gray-400"
                            )} />
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
