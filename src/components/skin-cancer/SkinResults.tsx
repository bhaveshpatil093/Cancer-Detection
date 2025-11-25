import { SkinCancerPrediction, SkinCancerClass } from '../../types'
import { Download, RefreshCw, AlertCircle } from 'lucide-react'
import ProbabilityChart from '../visualizations/ProbabilityChart'
import ConfusionMatrix from '../visualizations/ConfusionMatrix'
import Button from '../common/Button'
import { generateSkinCancerReport } from '../../utils/reportGenerator'
import { useState } from 'react'

interface SkinResultsProps {
  prediction: SkinCancerPrediction
  imageUrl: string
  onAnalyzeAnother: () => void
}

const classNames: Record<SkinCancerClass, { name: string; risk: 'high' | 'medium' | 'low' }> = {
  mel: { name: 'Melanoma', risk: 'high' },
  nv: { name: 'Melanocytic Nevi', risk: 'low' },
  bcc: { name: 'Basal Cell Carcinoma', risk: 'medium' },
  akiec: { name: 'Actinic Keratoses', risk: 'medium' },
  bkl: { name: 'Benign Keratosis', risk: 'low' },
  df: { name: 'Dermatofibroma', risk: 'low' },
  vasc: { name: 'Vascular Lesions', risk: 'low' },
}

const SkinResults = ({ prediction, imageUrl, onAnalyzeAnother }: SkinResultsProps) => {
  const [generatingReport, setGeneratingReport] = useState(false)

  const className = classNames[prediction.prediction]
  const confidencePercent = (prediction.confidence * 100).toFixed(2)

  const riskColors = {
    high: 'bg-red-100 text-red-800 border-red-300',
    medium: 'bg-amber-100 text-amber-800 border-amber-300',
    low: 'bg-green-100 text-green-800 border-green-300',
  }

  const handleDownloadReport = async () => {
    setGeneratingReport(true)
    try {
      await generateSkinCancerReport(prediction, imageUrl, className.name)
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
      <div className="card border-2 border-primary">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-2xl font-bold mb-2">Diagnosis Result</h3>
            <div className="flex items-center space-x-3">
              <span className="text-3xl font-bold text-primary">{className.name}</span>
              <span
                className={`px-3 py-1 rounded-full text-sm font-semibold border ${riskColors[className.risk]}`}
              >
                {className.risk.toUpperCase()} RISK
              </span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-600 mb-1">Confidence</div>
            <div className="text-3xl font-bold text-primary">{confidencePercent}%</div>
          </div>
        </div>

        {/* Voting Breakdown */}
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="text-sm font-semibold text-gray-700 mb-2">Model Voting:</div>
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-blue-50 p-3 rounded-lg">
              <div className="text-xs text-gray-600 mb-1">CNN</div>
              <div className="font-semibold">
                {classNames[prediction.voting_details.cnn_vote].name}
              </div>
            </div>
            <div className="bg-purple-50 p-3 rounded-lg">
              <div className="text-xs text-gray-600 mb-1">FractalNet</div>
              <div className="font-semibold">
                {classNames[prediction.voting_details.fractalnet_vote].name}
              </div>
            </div>
            <div className="bg-green-50 p-3 rounded-lg">
              <div className="text-xs text-gray-600 mb-1">XGBoost</div>
              <div className="font-semibold">
                {classNames[prediction.voting_details.xgboost_vote].name}
              </div>
            </div>
          </div>
        </div>

        {/* Processing Time */}
        <div className="mt-4 text-sm text-gray-600">
          Processing time: {prediction.processing_time.toFixed(2)} seconds
        </div>
      </div>

      {/* Probability Chart */}
      <div className="card">
        <ProbabilityChart probabilities={prediction.all_probabilities} />
      </div>

      {/* Confusion Matrix */}
      <div className="card">
        <ConfusionMatrix matrix={prediction.confusion_matrix} />
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Button
          onClick={handleDownloadReport}
          disabled={generatingReport}
          className="flex items-center justify-center"
        >
          <Download className="h-5 w-5 mr-2" />
          {generatingReport ? 'Generating...' : 'Download PDF Report'}
        </Button>
        <Button variant="outline" onClick={onAnalyzeAnother} className="flex items-center justify-center">
          <RefreshCw className="h-5 w-5 mr-2" />
          Analyze Another Image
        </Button>
      </div>

      {/* Disclaimer */}
      <div className="bg-amber-50 border-l-4 border-amber-400 p-4 rounded">
        <div className="flex">
          <AlertCircle className="h-5 w-5 text-amber-600 mr-3 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-amber-900">
            <strong>Important:</strong> This result is for research and demonstration purposes only.
            It is not a clinical diagnosis. Please consult a qualified dermatologist for medical advice.
          </div>
        </div>
      </div>
    </div>
  )
}

export default SkinResults

