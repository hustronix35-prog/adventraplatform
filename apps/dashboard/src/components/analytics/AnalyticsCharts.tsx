'use client'

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell } from 'recharts'
import { Download, Share2, Printer } from 'lucide-react'
import { toast } from 'sonner'
import { ProgressBar } from '@/components/ui/ProgressBar'

interface AnalyticsChartsProps {
    data: {
        revenue: number
        bookingsCount: number
        tripPerformance: {
            name: string
            booked: number
            total: number
        }[]
        revenueData: {
            name: string
            value: number
        }[]
        engagementData: {
            name: string
            value: number
        }[]
        messagesData: {
            name: string
            received: number
            response: number
        }[]
    }
}

export default function AnalyticsCharts({ data }: AnalyticsChartsProps) {
    const { revenueData, tripPerformance, engagementData, messagesData } = data

    const handleExportPDF = () => {
        window.print()
    }

    const handleExportExcel = () => {
        try {
            // Create CSV content
            const headers = ['Month,Revenue\n']
            const rows = revenueData.map(row => `${row.name},${row.value}`)
            const csvContent = headers.concat(rows).join('\n')

            // Create Blob and Link
            const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
            const url = URL.createObjectURL(blob)
            const link = document.createElement('a')
            link.setAttribute('href', url)
            link.setAttribute('download', 'analytics_report.csv')
            link.style.visibility = 'hidden'
            document.body.appendChild(link)
            link.click()
            document.body.removeChild(link)
            toast.success('Report downloaded successfully')
        } catch (error) {
            toast.error('Failed to export report')
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center print:hidden">
                <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
                <div className="flex gap-3">
                    <button
                        onClick={handleExportExcel}
                        className="flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-600 rounded-xl text-sm font-medium hover:bg-indigo-100 transition-colors"
                    >
                        <Download className="w-4 h-4" />
                        Export to Excel
                    </button>
                    <button
                        onClick={handleExportPDF}
                        className="flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-600 rounded-xl text-sm font-medium hover:bg-indigo-100 transition-colors"
                    >
                        <Printer className="w-4 h-4" />
                        Print / PDF
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Financial Insights */}
                <div className="col-span-1 md:col-span-2 bg-white p-6 rounded-3xl border border-gray-100 shadow-sm print:break-inside-avoid">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="font-bold text-gray-900">Financial Insights (Revenue)</h3>
                        <select aria-label="Select time range" className="bg-gray-50 border-none text-sm text-gray-500 rounded-lg px-3 py-1 outline-none">
                            <option>Yearly</option>
                        </select>
                    </div>
                    <div className="h-[250px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={revenueData}>
                                <defs>
                                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1} />
                                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                                <Tooltip formatter={(value) => [`$${value}`, 'Revenue']} />
                                <Area type="monotone" dataKey="value" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Payouts & Commission */}
                <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col justify-between print:break-inside-avoid">
                    <div>
                        <h3 className="font-bold text-gray-900 mb-4">Payouts Status</h3>
                        <div className="flex items-center justify-center h-[150px] relative">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={[{ value: 100 }]}
                                        innerRadius={40}
                                        outerRadius={60}
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        <Cell fill="#6366f1" />
                                    </Pie>
                                </PieChart>
                            </ResponsiveContainer>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <span className="text-2xl font-bold text-gray-900">100%</span>
                            </div>
                        </div>
                        <div className="flex justify-center gap-4 mt-2 text-xs text-gray-500">
                            <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-indigo-500"></div>Completed</div>
                        </div>
                    </div>
                    <div className="mt-6 pt-6 border-t border-gray-100">
                        <h3 className="font-bold text-gray-900 mb-2">Commission Rate</h3>
                        <p className="text-sm text-gray-500">Standard Platform Fee - 5%</p>
                    </div>
                </div>

                {/* Bookings Overview */}
                <div className="col-span-1 md:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6 print:break-inside-avoid">
                    <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                        <h3 className="font-bold text-gray-900 mb-4">Revenue Trend</h3>
                        <div className="h-[150px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={revenueData}>
                                    <Bar dataKey="value" fill="#6366f1" radius={[4, 4, 0, 0]} />
                                    <Tooltip />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center justify-center">
                        <h3 className="font-bold text-gray-900 mb-4 self-start">Total Bookings</h3>
                        <div className="text-5xl font-bold text-indigo-600">
                            {data.bookingsCount}
                        </div>
                        <p className="text-gray-500 text-sm mt-2">Confirmed Trip Bookings</p>
                    </div>
                    <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                        <h3 className="font-bold text-gray-900 mb-4">Customer Retention (Est)</h3>
                        <div className="h-[150px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={revenueData}>
                                    <Line type="monotone" dataKey="value" stroke="#6366f1" strokeWidth={3} dot={false} />
                                    <Tooltip />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>

                {/* Trip Performance Table */}
                <div className="col-span-1 md:col-span-2 bg-white p-6 rounded-3xl border border-gray-100 shadow-sm print:break-inside-avoid">
                    <h3 className="font-bold text-gray-900 mb-4">Top Trips Performance</h3>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="text-left text-xs text-gray-500 border-b border-gray-50">
                                    <th className="pb-2">#</th>
                                    <th className="pb-2">Trip Name</th>
                                    <th className="pb-2 text-right">Booked</th>
                                    <th className="pb-2 w-32 pl-4">Capacity</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {tripPerformance.map((trip, i) => (
                                    <tr key={i}>
                                        <td className="py-3 text-sm text-gray-500">{i + 1}</td>
                                        <td className="py-3 text-sm font-medium text-gray-900">{trip.name}</td>
                                        <td className="py-3 text-sm text-gray-500 text-right">{trip.booked}</td>
                                        <td className="py-3 w-32 pl-4">
                                            <ProgressBar
                                                value={trip.booked}
                                                max={trip.total}
                                            />
                                        </td>
                                    </tr>
                                ))}
                                {tripPerformance.length === 0 && (
                                    <tr>
                                        <td colSpan={4} className="py-4 text-center text-sm text-gray-400">
                                            No booking data available yet.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Engagement Insight */}
                <div className="col-span-1 md:col-span-2 bg-white p-6 rounded-3xl border border-gray-100 shadow-sm print:break-inside-avoid">
                    <h3 className="font-bold text-gray-900 mb-4">Weekly Engagement</h3>
                    <div className="h-[200px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={engagementData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                                <Tooltip />
                                <Line type="monotone" dataKey="value" stroke="#f97316" strokeWidth={3} dot={false} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Messages Stats */}
                <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm print:break-inside-avoid">
                    <h3 className="font-bold text-gray-900 mb-4">Message Volume</h3>
                    <div className="h-[200px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={messagesData}>
                                <defs>
                                    <linearGradient id="colorReceived" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1} />
                                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorResponse" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#93c5fd" stopOpacity={0.1} />
                                        <stop offset="95%" stopColor="#93c5fd" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                                <Tooltip />
                                <Area type="monotone" dataKey="received" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#colorReceived)" />
                                <Area type="monotone" dataKey="response" stroke="#93c5fd" strokeWidth={2} fillOpacity={1} fill="url(#colorResponse)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    )
}
