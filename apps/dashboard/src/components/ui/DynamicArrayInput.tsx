'use client';

import { useState, useEffect } from 'react';
import { Plus, Trash2, Link as LinkIcon } from 'lucide-react';

interface DynamicArrayInputProps {
    label: string;
    values: string[];
    onChange: (values: string[]) => void;
    placeholder?: string;
    type?: 'text' | 'url';
}

export default function DynamicArrayInput({ label, values, onChange, placeholder, type = 'text' }: DynamicArrayInputProps) {
    // Local state to manage inputs before sync? No, direct control is better for forms if performance allows.
    // But for a simple list, we can just use the prop.

    // Ensure we always have an array
    const list = Array.isArray(values) ? values : [];

    const handleAdd = () => {
        onChange([...list, '']);
    };

    const handleRemove = (index: number) => {
        const newList = [...list];
        newList.splice(index, 1);
        onChange(newList);
    };

    const handleChange = (index: number, value: string) => {
        const newList = [...list];
        newList[index] = value;
        onChange(newList);
    };

    return (
        <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">{label}</label>
            <div className="space-y-3">
                {list.map((item, index) => (
                    <div key={index} className="flex gap-2">
                        <div className="relative flex-1">
                            {type === 'url' && (
                                <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            )}
                            <input
                                type={type}
                                value={item}
                                onChange={(e) => handleChange(index, e.target.value)}
                                className={`w-full ${type === 'url' ? 'pl-9' : 'px-4'} py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-gray-900`}
                                placeholder={placeholder}
                            />
                        </div>
                        <button
                            type="button"
                            onClick={() => handleRemove(index)}
                            aria-label="Remove item"
                            className="p-2.5 text-red-500 hover:bg-red-50 rounded-xl transition-colors"
                        >
                            <Trash2 className="w-5 h-5" />
                        </button>
                    </div>
                ))}

                <button
                    type="button"
                    onClick={handleAdd}
                    className="flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 px-2 py-1"
                >
                    <Plus className="w-4 h-4" />
                    Add {label.slice(0, -1)} {/* Crude singularization */}
                </button>
            </div>

            {/* Hidden input to serialize for FormData if needed, but we likely need to handle this in parent submit */}
            <input type="hidden" name={label.toLowerCase()} value={JSON.stringify(list)} />
        </div>
    );
}
