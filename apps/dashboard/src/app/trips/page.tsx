import { getAdminTrips } from '@/app/actions/admin';
import TripsClient from '@/components/trips/TripsClient';

export default async function TripsPage() {
    const { data: trips, error } = await getAdminTrips();

    return (
        <div className="space-y-6 h-full">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Trips</h1>
                    <p className="text-gray-500">Manage your travel packages and itineraries.</p>
                </div>
            </div>

            <TripsClient trips={trips || []} error={error} />
        </div>
    );
}
