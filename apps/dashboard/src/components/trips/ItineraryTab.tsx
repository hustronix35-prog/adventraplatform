interface ItineraryDay {
    day: number;
    title: string;
    description: string;
}

interface ItineraryTabProps {
    itinerary: ItineraryDay[];
}

export default function ItineraryTab({ itinerary }: ItineraryTabProps) {
    if (!itinerary || itinerary.length === 0) return <div className="text-gray-500 italic">No itinerary available.</div>;

    return (
        <div className="space-y-6">
            <h3 className="text-lg font-bold text-gray-900">Itinerary</h3>
            <div className="space-y-6 relative before:absolute before:left-3.5 before:top-2 before:h-full before:w-0.5 before:bg-gray-200">
                {itinerary.map((day, index) => (
                    <div key={index} className="relative pl-10">
                        <div className="absolute left-0 top-0 w-7 h-7 rounded-full bg-white border-2 border-primary flex items-center justify-center font-bold text-primary text-xs z-10">
                            {day.day}
                        </div>
                        <h4 className="text-base font-bold text-gray-900 mb-1">{day.title}</h4>
                        <p className="text-gray-600 text-sm">{day.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
