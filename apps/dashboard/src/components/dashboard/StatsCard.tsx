import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatsCardProps {
    title: string;
    value: string;
    change: string;
    trend: 'up' | 'down' | 'neutral';
    icon: LucideIcon;
    color: 'blue' | 'green' | 'purple' | 'orange';
}

const colorMap = {
    blue: 'bg-blue-50 text-blue-600',
    green: 'bg-green-50 text-green-600',
    purple: 'bg-purple-50 text-purple-600',
    orange: 'bg-orange-50 text-orange-600',
};

export default function StatsCard({ title, value, change, trend, icon: Icon, color }: StatsCardProps) {
    return (
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
                <div className={cn("p-3 rounded-xl", colorMap[color])}>
                    <Icon className="w-6 h-6" />
                </div>
                <span className={cn(
                    "text-xs font-medium px-2 py-1 rounded-full",
                    trend === 'up' ? "bg-green-50 text-green-600" :
                        trend === 'down' ? "bg-red-50 text-red-600" :
                            "bg-gray-50 text-gray-600"
                )}>
                    {change}
                </span>
            </div>
            <h3 className="text-gray-500 text-sm font-medium mb-1">{title}</h3>
            <p className="text-2xl font-bold text-gray-900">{value}</p>
        </div>
    );
}
