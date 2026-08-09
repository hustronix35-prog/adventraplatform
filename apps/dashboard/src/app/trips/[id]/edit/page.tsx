import { getTrip } from '@/app/actions/trips';
import TripCreationForm from '@/components/trips/TripCreationForm';
import { notFound } from 'next/navigation';

export default async function EditTripPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const { data: trip } = await getTrip(id);

    if (!trip) {
        notFound();
    }

    return (
        <div className="max-w-6xl mx-auto">
            <h1 className="text-2xl font-bold text-gray-900 mb-6">Edit Trip</h1>
            <TripCreationForm trip={trip} />
        </div>
    );
}
