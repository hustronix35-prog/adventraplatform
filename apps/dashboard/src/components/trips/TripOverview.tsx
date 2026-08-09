import { CheckCircle2, Calendar, Mountain, MapPin, Flag, XCircle } from "lucide-react";

interface TripOverviewProps {
    description: string;
    highlights: string[];
    inclusions: string[];
    exclusions: string[];
    bestTime?: string | null;
    tripType?: string | null;
    summitHeight?: string | null;
    region?: string | null;
}

export default function TripOverview({
    description,
    highlights,
    inclusions,
    exclusions,
    bestTime,
    tripType,
    summitHeight,
    region,
}: TripOverviewProps) {
    return (
        <div className="space-y-8">
            <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-xl">
                {bestTime && (
                    <div>
                        <h3 className="text-xs font-medium text-gray-500 mb-1 flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5" />
                            Best Time
                        </h3>
                        <p className="font-semibold text-gray-900 text-sm">{bestTime}</p>
                    </div>
                )}
                {tripType && (
                    <div>
                        <h3 className="text-xs font-medium text-gray-500 mb-1 flex items-center gap-1.5">
                            <Flag className="w-3.5 h-3.5" />
                            Trip Type
                        </h3>
                        <p className="font-semibold text-gray-900 text-sm">{tripType}</p>
                    </div>
                )}
                {summitHeight && (
                    <div>
                        <h3 className="text-xs font-medium text-gray-500 mb-1 flex items-center gap-1.5">
                            <Mountain className="w-3.5 h-3.5" />
                            Summit
                        </h3>
                        <p className="font-semibold text-gray-900 text-sm">{summitHeight}</p>
                    </div>
                )}
                {region && (
                    <div>
                        <h3 className="text-xs font-medium text-gray-500 mb-1 flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5" />
                            Region
                        </h3>
                        <p className="font-semibold text-gray-900 text-sm">{region}</p>
                    </div>
                )}
            </div>

            <div>
                <h2 className="text-lg font-bold text-gray-900 mb-3">Trip Summary</h2>
                <p className="text-gray-600 leading-relaxed text-sm whitespace-pre-wrap">{description}</p>
            </div>

            <div>
                <h2 className="text-lg font-bold text-gray-900 mb-3">Highlights</h2>
                <ul className="space-y-2">
                    {highlights.map((highlight, index) => (
                        <li key={index} className="flex items-start gap-2.5">
                            <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                            <span className="text-gray-700 text-sm">{highlight}</span>
                        </li>
                    ))}
                </ul>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                    <h3 className="text-base font-bold text-gray-900 mb-3">Inclusions</h3>
                    <ul className="space-y-2">
                        {inclusions.map((item, index) => (
                            <li key={index} className="flex items-start gap-2.5">
                                <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                                <span className="text-gray-600 text-sm">{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>
                <div>
                    <h3 className="text-base font-bold text-gray-900 mb-3">Exclusions</h3>
                    <ul className="space-y-2">
                        {exclusions.map((item, index) => (
                            <li key={index} className="flex items-start gap-2.5">
                                <XCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                                <span className="text-gray-600 text-sm">{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}
