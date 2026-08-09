interface RequirementsTabProps {
    requirements: string;
}

export default function RequirementsTab({ requirements }: RequirementsTabProps) {
    return (
        <div className="space-y-4">
            <h3 className="text-lg font-bold text-gray-900">Requirements & Information</h3>
            <div className="prose prose-sm prose-gray max-w-none text-gray-600 bg-gray-50 p-6 rounded-xl">
                <div className="whitespace-pre-wrap">{requirements || 'No requirements specified.'}</div>
            </div>
        </div>
    );
}
