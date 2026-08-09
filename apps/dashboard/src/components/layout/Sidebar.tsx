'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard,
    Map,
    CalendarCheck,
    Users,
    Settings,
    LogOut,
    Mountain,
    Calendar,
    MessageSquare,
    MessageCircle,
    BarChart3,
    User
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { signOut } from 'next-auth/react';

const navigation = [
    { name: 'Dashboard', href: '/', icon: LayoutDashboard },
    { name: 'Trips', href: '/trips', icon: Map },
    { name: 'Bookings', href: '/bookings', icon: CalendarCheck },
    { name: 'Calendar', href: '/calendar', icon: Calendar },
    { name: 'Messages', href: '/messages', icon: MessageSquare },
    { name: 'Community', href: '/community', icon: MessageCircle },
    { name: 'Customers', href: '/customers', icon: Users },
    { name: 'Analytics', href: '/analytics', icon: BarChart3 },
    { name: 'Profile', href: '/profile', icon: User },
    { name: 'Settings', href: '/settings', icon: Settings },
];

import { AdventraLogo } from '@/components/ui/AdventraLogo';

// ... (keep existing imports)

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <div className="flex flex-col h-full w-64 bg-white border-r border-gray-200">
            <div className="px-6 py-8 flex justify-center">
                <Link href="/" className="flex flex-col items-center gap-2">
                    <img src="/horizon-logo.png" className="w-16 h-16 object-contain" alt="Horizon Treks" />
                    <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-600 to-slate-800">
                        Horizon Treks
                    </span>
                </Link>
            </div>

            <nav className="flex-1 px-4 space-y-1">
                {navigation.map((item) => {
                    const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors",
                                isActive
                                    ? "bg-primary text-white shadow-lg shadow-primary/30"
                                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                            )}
                        >
                            <item.icon className="w-5 h-5" />
                            {item.name}
                        </Link>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-gray-200" suppressHydrationWarning>
                <button
                    onClick={() => signOut({ callbackUrl: `${window.location.origin}/login` })}
                    className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
                >
                    <LogOut className="w-5 h-5" />
                    Sign Out
                </button>
            </div>
        </div>
    );
}
