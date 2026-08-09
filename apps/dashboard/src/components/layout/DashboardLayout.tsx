'use client';

import Sidebar from './Sidebar';
import Header from './Header';
import { usePathname } from 'next/navigation';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const isPublicPage = pathname?.startsWith('/login') || pathname?.startsWith('/signup');

    if (isPublicPage) {
        return <div className="h-screen bg-gray-50">{children}</div>;
    }

    return (
        <div className="flex h-screen bg-gray-50 overflow-hidden font-sans">
            <Sidebar />
            <div className="flex-1 flex flex-col overflow-hidden">
                <Header />
                <main className="flex-1 overflow-y-auto p-8" suppressHydrationWarning>
                    {children}
                </main>
            </div>
        </div>
    );
}
