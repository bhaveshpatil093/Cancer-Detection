import { LungCancerPrediction, LungCancerClass } from '../../types'
import { Download, RefreshCw, AlertCircle } from 'lucide-react'
import AttentionMap from '../visualizations/AttentionMap'
import Button from '../common/Button'
import { generateLungCancerReport } from '../../utils/reportGenerator'
import { useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'

interface LungResultsProps {
  prediction: LungCancerPrediction
  imageUrl: string
  onAnalyzeAnother: () => void
}

const classColors: Record<LungCancerClass, string> = {
  Normal: '#10B981',
  Benign: '#F59E0B',
  Malignant: '#EF4444',
}

const LungResults = ({ prediction, imageUrl, onAnalyzeAnother }: LungResultsProps) => {
  const [generatingReport, setGeneratingReport] = useState(false)

  const confidencePercent = (prediction.confidence * 100).toFixed(2)

  const chartData = Object.entries(prediction.probabilities).map(([key, value]) => ({
    class: key,
    probability: Math.round(value * 10000) / 100,
    value: value,
  }))

  const totalProcessingTime = Object.values(prediction.processing_steps).reduce(
    (a, b) => a + b,
    0
  )

  const handleDownloadReport = async () => {
    setGeneratingReport(true)
    try {
      await generateLungCancerReport(prediction, imageUrl)
    } catch (error) {
      console.error('Error generating report:', error)
      alert('Failed to generate report. Please try again.')
    } finally {
      setGeneratingReport(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Primary Diagnosis */}
      <div className="card border-2 border-secondary">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-2xl font-bold mb-2">Diagnosis Result</h3>
            <div className="flex items-center space-x-3">
              <span
                className="text-3xl font-bold"
                style={{ color: classColors[prediction.classification] }}
              >
                {prediction.classification}
              </span>
              {prediction.classification === 'Malignant' && (
                <span className="px-3 py-1 rounded-full text-sm font-semibold bg-red-100 text-red-800 border border-red-300">
                  HIGH RISK
                </span>
              )}
              {prediction.classification === 'Benign' && (
                <span className="px-3 py-1 rounded-full text-sm font-semibold bg-amber-100 text-amber-800 border border-amber-300">
                  MONITOR
                </span>
              )}
              {prediction.classification === 'Normal' && (
                <span className="px-3 py-1 rounded-full text-sm font-semibold bg-green-100 text-green-800 border border-green-300">
                  NORMAL
                </span>
              )}
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-600 mb-1">Confidence</div>
            <div className="text-3xl font-bold text-secondary">{confidencePercent}%</div>
          </div>
        </div>

        {/* Processing Times */}
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="text-sm font-semibold text-gray-700 mb-2">Processing Steps:</div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="bg-blue-50 p-2 rounded-lg">
              <div className="text-xs text-gray-600 mb-1">SAKTMF</div>
              <div className="font-semibold text-sm">
                {prediction.processing_steps.saktmf_time.toFixed(2)}s
              </div>
            </div>
            <div className="bg-purple-50 p-2 rounded-lg">
              <div className="text-xs text-gray-600 mb-1">Q-VRT</div>
              <div className="font-semibold text-sm">
                {prediction.processing_steps.qvrt_time.toFixed(2)}s
              </div>
            </div>
            <div className="bg-green-50 p-2 rounded-lg">
              <div className="text-xs text-gray-600 mb-1">PQCNNet</div>
              <div className="font-semibold text-sm">
                {prediction.processing_steps.pqcnnet_time.toFixed(2)}s
              </div>
            </div>
            <div className="bg-orange-50 p-2 rounded-lg">
              <div className="text-xs text-gray-600 mb-1">MWA</div>
              <div className="font-semibold text-sm">
                {prediction.processing_steps.mwa_time.toFixed(2)}s
              </div>
            </div>
          </div>
          <div className="mt-3 text-sm text-gray-600">
            Total processing time: {totalProcessingTime.toFixed(2)} seconds
          </div>
        </div>
      </div>

      {/* Probability Chart */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Class Probabilities</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="class" tick={{ fontSize: 12 }} />
            <YAxis
              label={{ value: 'Probability (%)', angle: -90, position: 'insideLeft' }}
              domain={[0, 100]}
            />
            <Tooltip
              formatter={(value: number) => [`${value.toFixed(2)}%`, 'Probability']}
              contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
            />
            <Bar dataKey="probability" radius={[8, 8, 0, 0]}>
              {chartData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={classColors[entry.class as LungCancerClass]}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Attention Map */}
      <div className="card">
        <AttentionMap
          originalImage={imageUrl}
          attentionMap={prediction.attention_map}
        />
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Button
          onClick={handleDownloadReport}
          disabled={generatingReport}
          variant="secondary"
          className="flex items-center justify-center"
        >
          <Download className="h-5 w-5 mr-2" />
          {generatingReport ? 'Generating...' : 'Download PDF Report'}
        </Button>
        <Button variant="outline" onClick={onAnalyzeAnother} className="flex items-center justify-center">
          <RefreshCw className="h-5 w-5 mr-2" />
          Analyze Another Scan
        </Button>
      </div>

      {/* Disclaimer */}
      <div className="bg-amber-50 border-l-4 border-amber-400 p-4 rounded">
        <div className="flex">
          <AlertCircle className="h-5 w-5 text-amber-600 mr-3 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-amber-900">
            <strong>Important:</strong> This result is for research and demonstration purposes only.
            It is not a clinical diagnosis. Please consult a qualified pulmonologist or oncologist for medical advice.
          </div>
        </div>
      </div>
    </div>
  )
}

export default LungResults

