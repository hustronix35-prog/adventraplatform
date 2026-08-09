import Image from 'next/image';

interface Place {
    title: string;
    image: string;
}

interface PlacesOfInterestProps {
    places: Place[];
}

export default function PlacesOfInterest({ places }: PlacesOfInterestProps) {
    if (!places || places.length === 0) return <div className="text-gray-500 italic">No places of interest listed.</div>;

    return (
        <div className="mb-8">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Places of Interest</h2>
            <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
                {places.map((place, index) => (
                    <div key={index} className="min-w-[180px] w-[180px] flex-shrink-0">
                        <div className="relative h-28 w-full rounded-xl overflow-hidden mb-2">
                            <Image
                                src={place.image}
                                alt={place.title}
                                fill
                                className="object-cover hover:scale-110 transition-transform duration-500"
                            />
                        </div>
                        <h3 className="font-medium text-gray-900 text-sm">{place.title}</h3>
                    </div>
                ))}
            </div>
        </div>
    );
}
