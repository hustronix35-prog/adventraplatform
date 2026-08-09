"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createTrip } from "@/app/actions/admin";
import Input from "../ui/Input";
import Button from "../ui/Button";
import { Loader2, Plus, X } from "lucide-react";
import { toast } from "sonner";

export default function CreateTripForm() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    // Simple state for lists
    const [inclusions, setInclusions] = useState<string[]>([]);
    const [incInput, setIncInput] = useState("");

    const handleAddInclusion = () => {
        if (incInput.trim()) {
            setInclusions([...inclusions, incInput.trim()]);
            setIncInput("");
        }
    };

    const removeInclusion = (index: number) => {
        setInclusions(inclusions.filter((_, i) => i !== index));
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);

        const formData = new FormData(e.currentTarget);
        const data: any = Object.fromEntries(formData.entries());
        data.inclusions = inclusions;

        // Mock itinerary for now to satisfy schema if required
        data.itinerary = [];
        data.highlights = [];

        const result = await createTrip(data);

        if (result.success) {
            toast.success("Trip created successfully!");
            router.push("/trips");
            router.refresh();
        } else {
            toast.error(result.error || "Failed to create trip");
        }
        setLoading(false);
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm space-y-8 max-w-3xl">
            <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                    <h3 className="font-semibold text-gray-900 border-b pb-2">Basic Info</h3>
                    <Input name="title" label="Trip Title" placeholder="e.g. Hidden Valleys of Spiti" required />
                    <Input name="location" label="Location" placeholder="e.g. Himachal Pradesh, India" required />

                    <div className="grid grid-cols-2 gap-4">
                        <Input name="duration" label="Duration String" placeholder="6 Days / 5 Nights" required />
                        <Input name="durationDays" type="number" label="Days Count" placeholder="6" required />
                    </div>
                </div>

                <div className="space-y-4">
                    <h3 className="font-semibold text-gray-900 border-b pb-2">Logistics</h3>
                    <div className="grid grid-cols-2 gap-4">
                        <Input name="price" type="number" label="Price (₹)" placeholder="24999" required />
                        <Input name="capacity" type="number" label="Total Seats" placeholder="15" required />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1.5">
                            <label className="text-sm font-medium text-gray-700">Difficulty</label>
                            <select
                                name="difficulty"
                                aria-label="Select Difficulty"
                                className="h-10 rounded-lg border border-gray-300 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                            >
                                <option value="Easy">Easy</option>
                                <option value="Moderate">Moderate</option>
                                <option value="Difficult">Difficult</option>
                            </select>
                        </div>
                        <div className="flex flex-col gap-1.5">
                            <label className="text-sm font-medium text-gray-700">Season</label>
                            <select
                                name="season"
                                aria-label="Select Season"
                                className="h-10 rounded-lg border border-gray-300 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                            >
                                <option value="Spring">Spring</option>
                                <option value="Summer">Summer</option>
                                <option value="Monsoon">Monsoon</option>
                                <option value="Autumn">Autumn</option>
                                <option value="Winter">Winter</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            <div className="space-y-4">
                <h3 className="font-semibold text-gray-900 border-b pb-2">Content</h3>
                <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-gray-700">Description</label>
                    <textarea
                        name="description"
                        rows={4}
                        className="rounded-lg border border-gray-300 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-y"
                        placeholder="Detailed description of the trip..."
                        required
                    />
                </div>
                <Input name="image" label="Cover Image URL" placeholder="https://..." required />
            </div>

            <div className="space-y-4">
                <h3 className="font-semibold text-gray-900 border-b pb-2">Inclusions</h3>
                <div className="flex gap-2">
                    <Input
                        value={incInput}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setIncInput(e.target.value)}
                        placeholder="Add an inclusion (e.g. Meals, Transport)"
                        className="flex-1"
                        label=""
                    />
                    <Button type="button" onClick={handleAddInclusion} variant="outline" className="mt-1" aria-label="Add inclusion">
                        <Plus className="w-5 h-5" />
                    </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                    {inclusions.map((inc, i) => (
                        <span key={i} className="inline-flex items-center gap-1 px-3 py-1 bg-green-50 text-green-700 rounded-full text-sm">
                            {inc}
                            <button type="button" onClick={() => removeInclusion(i)} className="hover:text-green-900" aria-label={`Remove ${inc}`}>
                                <X className="w-3 h-3" />
                            </button>
                        </span>
                    ))}
                </div>
            </div>

            <div className="pt-4 flex justify-end gap-4">
                <Button type="button" variant="ghost" onClick={() => router.back()}>Cancel</Button>
                <Button type="submit" disabled={loading}>
                    {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
                    Create Trip
                </Button>
            </div>
        </form>
    );
}
