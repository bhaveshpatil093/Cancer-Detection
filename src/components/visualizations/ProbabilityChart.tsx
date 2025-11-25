import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { SkinCancerClass } from '../../types'

interface ProbabilityChartProps {
  probabilities: Record<SkinCancerClass, number>
  className?: string
}

const classNames: Record<SkinCancerClass, string> = {
  mel: 'Melanoma',
  nv: 'Melanocytic Nevi',
  bcc: 'Basal Cell Carcinoma',
  akiec: 'Actinic Keratoses',
  bkl: 'Benign Keratosis',
  df: 'Dermatofibroma',
  vasc: 'Vascular Lesions',
}

const getColor = (value: number): string => {
  if (value > 0.5) return '#EF4444' // High risk - red
  if (value > 0.3) return '#F59E0B' // Medium risk - amber
  return '#10B981' // Low risk - green
}

const ProbabilityChart = ({ probabilities, className = '' }: ProbabilityChartProps) => {
  const data = Object.entries(probabilities).map(([key, value]) => ({
    class: classNames[key as SkinCancerClass],
    code: key,
    probability: Math.round(value * 10000) / 100, // Convert to percentage
    value: value,
  }))

  // Sort by probability descending
  data.sort((a, b) => b.probability - a.probability)

  return (
    <div className={className}>
      <h3 className="text-lg font-semibold mb-4">Class Probabilities</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis
            dataKey="class"
            angle={-45}
            textAnchor="end"
            height={100}
            tick={{ fontSize: 10 }}
          />
          <YAxis
            label={{ value: 'Probability (%)', angle: -90, position: 'insideLeft' }}
            domain={[0, 100]}
          />
          <Tooltip
            formatter={(value: number) => [`${value.toFixed(2)}%`, 'Probability']}
            contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
          />
          <Bar dataKey="probability" radius={[8, 8, 0, 0]}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={getColor(entry.value)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default ProbabilityChart

