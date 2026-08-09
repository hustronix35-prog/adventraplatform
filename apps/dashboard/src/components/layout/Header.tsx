'use client';

import { Search, Bell, User, LogOut, Settings } from 'lucide-react';
import { useSession, signOut } from 'next-auth/react';
import Image from 'next/image';
import Link from 'next/link';
import { useState, useRef, useEffect } from 'react';

export default function Header() {
    const { data: session, update } = useSession();
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const [profile, setProfile] = useState<any>(null);

    useEffect(() => {
        // Fetch fresh profile data to ensure navbar is up to date
        import('@/app/actions/organizer').then(({ getOrganizerProfile }) => {
            getOrganizerProfile().then(data => {
                if (data) setProfile(data);
            });
        });

        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsDropdownOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [session]); // Refetch when session changes/mounts

    // Use profile data if available, fallback to session
    const displayName = profile?.name || session?.user?.name || 'Organizer';
    const displayImage = profile?.image || session?.user?.image;

    return (
        <header className="h-20 bg-white border-b border-gray-200 flex items-center justify-between px-8 z-20 relative">
            <div className="flex items-center gap-4 flex-1">
                <div className="relative w-96" suppressHydrationWarning>
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search anything..."
                        className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                        suppressHydrationWarning
                    />
                </div>
            </div>

            <div className="flex items-center gap-6">
                <button className="relative p-2 text-gray-500 hover:bg-gray-50 rounded-full transition-colors" aria-label="Notifications">
                    <Bell className="w-6 h-6" />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
                </button>

                <div className="relative" ref={dropdownRef}>
                    <button
                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                        className="flex items-center gap-3 pl-6 border-l border-gray-200 hover:opacity-80 transition-opacity"
                    >
                        <div className="text-right hidden md:block">
                            <p className="text-sm font-semibold text-gray-900">{displayName}</p>
                            <p className="text-xs text-gray-500">Admin</p>
                        </div>
                        <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center border border-gray-200 overflow-hidden relative">
                            {displayImage ? (
                                <Image
                                    src={displayImage}
                                    alt={displayName}
                                    fill
                                    className="object-cover"
                                />
                            ) : (
                                <User className="w-5 h-5 text-gray-600" />
                            )}
                        </div>
                    </button>

                    {isDropdownOpen && (
                        <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-1 animate-in fade-in zoom-in-95 duration-200">
                            <div className="px-4 py-2 border-b border-gray-100 md:hidden">
                                <p className="text-sm font-semibold text-gray-900">{displayName}</p>
                                <p className="text-xs text-gray-500">{session?.user?.email}</p>
                            </div>
                            <Link
                                href="/settings"
                                className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                                onClick={() => setIsDropdownOpen(false)}
                            >
                                <Settings className="w-4 h-4" />
                                Settings
                            </Link>
                            <button
                                onClick={() => signOut({ callbackUrl: `${window.location.origin}/login` })}
                                className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors text-left"
                            >
                                <LogOut className="w-4 h-4" />
                                Sign Out
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}
