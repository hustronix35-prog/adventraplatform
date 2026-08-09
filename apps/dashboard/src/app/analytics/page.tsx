import AnalyticsCharts from '@/components/analytics/AnalyticsCharts'
import { getAnalyticsData } from '@/app/actions/analytics'

export default async function AnalyticsPage() {
    const data = await getAnalyticsData()

    return (
        <div className="pb-10">
            <AnalyticsCharts data={data} />
        </div>
    )
}
