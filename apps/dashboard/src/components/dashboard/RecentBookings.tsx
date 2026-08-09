import { MoreHorizontal } from 'lucide-react';
import Image from 'next/image';

interface RecentBookingsProps {
    bookings: {
        id: string;
        user: string;
        trip: string;
        date: string;
        amount: string;
        status: string;
        avatar: string;
    }[];
}

export default function RecentBookings({ bookings }: RecentBookingsProps) {
    return (
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-gray-900">Recent Bookings</h3>
                <button className="text-sm text-primary font-medium hover:underline">View All</button>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            <th className="pb-4">Customer</th>
                            <th className="pb-4">Trip</th>
                            <th className="pb-4">Date</th>
                            <th className="pb-4">Amount</th>
                            <th className="pb-4">Status</th>
                            <th className="pb-4"></th>
                        </tr>
                    </thead>
                    <tbody className="space-y-4">
                        {bookings.length === 0 ? (
                            <tr>
                                <td colSpan={6} className="text-center py-4 text-gray-500 text-sm">No recent bookings found.</td>
                            </tr>
                        ) : (
                            bookings.map((booking) => (
                                <tr key={booking.id} className="group">
                                    <td className="py-3">
                                        <div className="flex items-center gap-3">
                                            <Image src={booking.avatar} alt={booking.user} width={32} height={32} className="rounded-full object-cover" unoptimized />
                                            <span className="font-medium text-gray-900 text-sm">{booking.user}</span>
                                        </div>
                                    </td>
                                    <td className="py-3 text-sm text-gray-600">{booking.trip}</td>
                                    <td className="py-3 text-sm text-gray-500">{booking.date}</td>
                                    <td className="py-3 text-sm font-medium text-gray-900">{booking.amount}</td>
                                    <td className="py-3">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${booking.status === 'Confirmed' ? 'bg-green-100 text-green-800' :
                                            booking.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                                                'bg-red-100 text-red-800'
                                            }`}>
                                            {booking.status}
                                        </span>
                                    </td>
                                    <td className="py-3 text-right">
                                        <button className="text-gray-400 hover:text-gray-600" aria-label="More options">
                                            <MoreHorizontal className="w-5 h-5" />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
