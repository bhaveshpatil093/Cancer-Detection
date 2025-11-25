import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'

interface PerformanceMetricsProps {
  metrics: {
    accuracy: number
    precision: number
    recall: number
    f1Score: number
    specificity: number
  }
  dataset?: string
  className?: string
}

const PerformanceMetrics = ({ metrics, dataset, className = '' }: PerformanceMetricsProps) => {
  const data = [
    {
      metric: 'Accuracy',
      value: metrics.accuracy * 100,
    },
    {
      metric: 'Precision',
      value: metrics.precision * 100,
    },
    {
      metric: 'Recall',
      value: metrics.recall * 100,
    },
    {
      metric: 'F1-Score',
      value: metrics.f1Score * 100,
    },
    {
      metric: 'Specificity',
      value: metrics.specificity * 100,
    },
  ]

  return (
    <div className={className}>
      {dataset && <h3 className="text-lg font-semibold mb-2">{dataset}</h3>}
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="metric" tick={{ fontSize: 12 }} />
          <YAxis
            label={{ value: 'Percentage (%)', angle: -90, position: 'insideLeft' }}
            domain={[0, 100]}
          />
          <Tooltip
            formatter={(value: number) => [`${value.toFixed(2)}%`, 'Score']}
            contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
          />
          <Bar dataKey="value" fill="#0066CC" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
      <div className="mt-4 grid grid-cols-2 md:grid-cols-5 gap-4">
        {data.map((item) => (
          <div key={item.metric} className="text-center">
            <div className="text-2xl font-bold text-primary">{item.value.toFixed(2)}%</div>
            <div className="text-sm text-gray-600">{item.metric}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default PerformanceMetrics

