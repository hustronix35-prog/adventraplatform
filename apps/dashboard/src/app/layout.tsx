import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Toaster } from "sonner";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Horizon Treks Dashboard",
  description: "Admin dashboard for Horizon Treks",
  icons: {
    icon: '/horizon-logo.png',
    apple: '/horizon-logo.png',
  }
};

import SessionProvider from "@/components/providers/SessionProvider";

// ... imports

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>
        <SessionProvider>
          <DashboardLayout>
            {children}
          </DashboardLayout>
          <Toaster position="top-center" />
        </SessionProvider>
      </body>
    </html>
  );
}
