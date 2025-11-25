import PerformanceMetrics from '../components/visualizations/PerformanceMetrics'
import Card from '../components/common/Card'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, LineChart, Line } from 'recharts'

const PerformancePage = () => {
  const skinMetrics = {
    accuracy: 0.9869,
    precision: 0.9874,
    recall: 0.9869,
    f1Score: 0.9868,
    specificity: 0.1649,
  }

  const lungMetricsIQ = {
    accuracy: 0.999,
    precision: 0.998,
    recall: 0.996,
    f1Score: 0.997,
    specificity: 0.995,
  }

  const lungMetricsLIDC = {
    accuracy: 0.998,
    precision: 0.997,
    recall: 0.995,
    f1Score: 0.996,
    specificity: 0.994,
  }

  const comparisonData = [
    {
      metric: 'Accuracy',
      skin: 98.69,
      lungIQ: 99.9,
      lungLIDC: 99.8,
    },
    {
      metric: 'Precision',
      skin: 98.74,
      lungIQ: 99.8,
      lungLIDC: 99.7,
    },
    {
      metric: 'Recall',
      skin: 98.69,
      lungIQ: 99.6,
      lungLIDC: 99.5,
    },
    {
      metric: 'F1-Score',
      skin: 98.68,
      lungIQ: 99.7,
      lungLIDC: 99.6,
    },
    {
      metric: 'Specificity',
      skin: 16.49,
      lungIQ: 99.5,
      lungLIDC: 99.4,
    },
  ]

  // Mock training/validation curves
  const trainingCurveData = Array.from({ length: 20 }, (_, i) => ({
    epoch: i + 1,
    training: 100 - (100 - 98.69) * Math.exp(-i / 5),
    validation: 100 - (100 - 98.69) * Math.exp(-i / 5) - Math.random() * 2,
  }))

  return (
    <div className="min-h-screen py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Performance Metrics
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive performance evaluation of our cancer detection models
          </p>
        </div>

        {/* Skin Cancer Metrics */}
        <section className="mb-16">
          <Card>
            <h2 className="text-3xl font-heading font-bold mb-8 text-primary">
              Skin Cancer Detection Performance
            </h2>
            <PerformanceMetrics metrics={skinMetrics} dataset="HAM10000 Dataset" />
          </Card>
        </section>

        {/* Lung Cancer Metrics */}
        <section className="mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card>
              <h2 className="text-2xl font-heading font-bold mb-6 text-secondary">
                IQ-OTH/NCCD Dataset
              </h2>
              <PerformanceMetrics metrics={lungMetricsIQ} />
            </Card>
            <Card>
              <h2 className="text-2xl font-heading font-bold mb-6 text-secondary">
                LIDC-IDRI Dataset
              </h2>
              <PerformanceMetrics metrics={lungMetricsLIDC} />
            </Card>
          </div>
        </section>

        {/* Comparison Chart */}
        <section className="mb-16">
          <Card>
            <h2 className="text-3xl font-heading font-bold mb-8">
              Model Comparison
            </h2>
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={comparisonData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="metric" tick={{ fontSize: 12 }} />
                <YAxis
                  label={{ value: 'Percentage (%)', angle: -90, position: 'insideLeft' }}
                  domain={[0, 100]}
                />
                <Tooltip
                  formatter={(value: number) => [`${value.toFixed(2)}%`, '']}
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                />
                <Legend />
                <Bar dataKey="skin" fill="#0066CC" name="Skin Cancer (HAM10000)" radius={[8, 8, 0, 0]} />
                <Bar dataKey="lungIQ" fill="#00A896" name="Lung Cancer (IQ-OTH/NCCD)" radius={[8, 8, 0, 0]} />
                <Bar dataKey="lungLIDC" fill="#10B981" name="Lung Cancer (LIDC-IDRI)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </section>

        {/* Training Curves */}
        <section className="mb-16">
          <Card>
            <h2 className="text-3xl font-heading font-bold mb-8">
              Training & Validation Curves
            </h2>
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={trainingCurveData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="epoch" label={{ value: 'Epoch', position: 'insideBottom', offset: -5 }} />
                <YAxis
                  label={{ value: 'Accuracy (%)', angle: -90, position: 'insideLeft' }}
                  domain={[90, 100]}
                />
                <Tooltip
                  formatter={(value: number) => [`${value.toFixed(2)}%`, '']}
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="training"
                  stroke="#0066CC"
                  strokeWidth={2}
                  name="Training Accuracy"
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="validation"
                  stroke="#00A896"
                  strokeWidth={2}
                  name="Validation Accuracy"
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </section>

        {/* Performance Table */}
        <section>
          <Card>
            <h2 className="text-3xl font-heading font-bold mb-8">
              Detailed Performance Metrics
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border border-gray-300 p-3 text-left font-semibold">Model</th>
                    <th className="border border-gray-300 p-3 text-center font-semibold">Accuracy</th>
                    <th className="border border-gray-300 p-3 text-center font-semibold">Precision</th>
                    <th className="border border-gray-300 p-3 text-center font-semibold">Recall</th>
                    <th className="border border-gray-300 p-3 text-center font-semibold">F1-Score</th>
                    <th className="border border-gray-300 p-3 text-center font-semibold">Specificity</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-300 p-3 font-medium">Skin Cancer (HAM10000)</td>
                    <td className="border border-gray-300 p-3 text-center">98.69%</td>
                    <td className="border border-gray-300 p-3 text-center">98.74%</td>
                    <td className="border border-gray-300 p-3 text-center">98.69%</td>
                    <td className="border border-gray-300 p-3 text-center">98.68%</td>
                    <td className="border border-gray-300 p-3 text-center">16.49%</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="border border-gray-300 p-3 font-medium">Lung Cancer (IQ-OTH/NCCD)</td>
                    <td className="border border-gray-300 p-3 text-center">99.9%</td>
                    <td className="border border-gray-300 p-3 text-center">99.8%</td>
                    <td className="border border-gray-300 p-3 text-center">99.6%</td>
                    <td className="border border-gray-300 p-3 text-center">99.7%</td>
                    <td className="border border-gray-300 p-3 text-center">99.5%</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-300 p-3 font-medium">Lung Cancer (LIDC-IDRI)</td>
                    <td className="border border-gray-300 p-3 text-center">99.8%</td>
                    <td className="border border-gray-300 p-3 text-center">99.7%</td>
                    <td className="border border-gray-300 p-3 text-center">99.5%</td>
                    <td className="border border-gray-300 p-3 text-center">99.6%</td>
                    <td className="border border-gray-300 p-3 text-center">99.4%</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Card>
        </section>
      </div>
    </div>
  )
}

export default PerformancePage

