'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react'
import { format, startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths } from 'date-fns'

import { getCalendarEvents } from '@/app/actions/calendar'
import { useEffect } from 'react'

// Remove dummy events
// const events = ...

export default function CalendarClient() {
    const [currentDate, setCurrentDate] = useState(new Date())
    const [view, setView] = useState('This Month')
    const [events, setEvents] = useState<any[]>([])

    useEffect(() => {
        async function loadEvents() {
            const response = await getCalendarEvents()
            if (response.success && response.data) {
                // Parse dates from strings to Date objects (if needed, though Date objects persist in server components, client boundary might serialize)
                // Actually server actions return Dates as strings often over network, but newer Next.js maps them back.
                // Let's assume standard object behavior but be safe.
                const parsedEvents = response.data.map((event: any) => ({
                    ...event,
                    start: new Date(event.start),
                    end: new Date(event.end)
                }))
                setEvents(parsedEvents)
            }
        }
        loadEvents()
    }, [])

    const monthStart = startOfMonth(currentDate)
    const monthEnd = endOfMonth(monthStart)
    const startDate = startOfWeek(monthStart)
    const endDate = endOfWeek(monthEnd)

    const calendarDays = eachDayOfInterval({ start: startDate, end: endDate })

    const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

    const nextMonth = () => setCurrentDate(addMonths(currentDate, 1))
    const prevMonth = () => setCurrentDate(subMonths(currentDate, 1))

    return (
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 h-full flex flex-col" suppressHydrationWarning>
            <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-2">
                    <button onClick={prevMonth} aria-label="Previous Month" className="p-1 hover:bg-gray-100 rounded-full transition-colors">
                        <ChevronLeft className="w-5 h-5 text-gray-500" />
                    </button>
                    <h2 className="text-2xl font-bold text-gray-900 min-w-[200px] text-center">{format(currentDate, 'MMMM yyyy')}</h2>
                    <button onClick={nextMonth} aria-label="Next Month" className="p-1 hover:bg-gray-100 rounded-full transition-colors">
                        <ChevronRight className="w-5 h-5 text-gray-500" />
                    </button>
                </div>

                <div className="flex bg-gray-100 p-1 rounded-xl">
                    {['This Month', 'Next 3 Months', 'Next 6 Months'].map((v) => (
                        <button
                            key={v}
                            onClick={() => setView(v)}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${view === v ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                                }`}
                        >
                            {v}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-7 mb-4">
                {weekDays.map(day => (
                    <div key={day} className="text-center text-sm font-medium text-gray-400 py-2">
                        {day}
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-7 grid-rows-5 gap-4 flex-1">
                {calendarDays.map((day, dayIdx) => {
                    const dayEvents = events.filter(e =>
                        isSameDay(day, e.start) ||
                        (day >= e.start && day <= e.end)
                    )

                    return (
                        <div
                            key={day.toString()}
                            className={`min-h-[100px] border-t border-gray-100 p-2 ${!isSameMonth(day, monthStart) ? 'bg-gray-50/50' : ''
                                }`}
                        >
                            <span className={`text-sm font-medium ${!isSameMonth(day, monthStart) ? 'text-gray-300' : 'text-gray-900'
                                }`}>
                                {format(day, 'd')}
                            </span>

                            <div className="mt-2 space-y-1">
                                {dayEvents.map(event => (
                                    <div
                                        key={event.id}
                                        className={`text-xs p-1.5 rounded-md border ${event.color} truncate`}
                                    >
                                        {event.title}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}
