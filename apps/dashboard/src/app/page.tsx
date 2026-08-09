import StatsCard from '@/components/dashboard/StatsCard';
import RevenueChart from '@/components/dashboard/RevenueChart';
import RecentBookings from '@/components/dashboard/RecentBookings';
import PopularTrips from '@/components/dashboard/PopularTrips';
import { DollarSign, Users, Map, Calendar } from 'lucide-react';
import { getDashboardStats, getRecentBookings, getPopularTrips, getRevenueData } from '@/app/actions/dashboard';

export default async function Home() {
  const [stats, recentBookings, popularTrips, revenueData] = await Promise.all([
    getDashboardStats(),
    getRecentBookings(),
    getPopularTrips(),
    getRevenueData()
  ]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
        <p className="text-gray-500">Welcome back, Spandan! Here&apos;s what&apos;s happening today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Revenue"
          value={`$${stats.revenue.toLocaleString()}`}
          change="+0%" // Needs historical data for real calc
          trend="neutral"
          icon={DollarSign}
          color="blue"
        />
        <StatsCard
          title="Total Bookings"
          value={stats.bookings.toString()}
          change="+0%"
          trend="neutral"
          icon={Calendar}
          color="purple"
        />
        <StatsCard
          title="Active Trips"
          value={stats.activeTrips.toString()}
          change="+0%"
          trend="neutral"
          icon={Map}
          color="orange"
        />
        <StatsCard
          title="New Customers"
          value={stats.newCustomers.toString()}
          change="+0%"
          trend="neutral"
          icon={Users}
          color="green"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <RevenueChart data={revenueData} />
        </div>
        <div>
          <PopularTrips trips={popularTrips} />
        </div>
      </div>

      <div className="grid grid-cols-1">
        <RecentBookings bookings={recentBookings} />
      </div>
    </div>
  );
}
