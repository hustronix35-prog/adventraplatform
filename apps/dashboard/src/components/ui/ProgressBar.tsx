
interface ProgressBarProps {
    value: number
    max?: number
    className?: string
    barClassName?: string
}

export function ProgressBar({ value, max = 100, className = "", barClassName = "bg-indigo-500" }: ProgressBarProps) {
    const percentage = Math.min(Math.max(0, (value / max) * 100), 100)

    return (
        <div className={`h-2 bg-gray-100 rounded-full overflow-hidden ${className}`}>
            <div
                className={`h-full rounded-full transition-all duration-500 ${barClassName}`}
                style={{ width: `${percentage}%` }}
            />
        </div>
    )
}
