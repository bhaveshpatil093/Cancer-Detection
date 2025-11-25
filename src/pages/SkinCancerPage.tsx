import { useState } from 'react'
import { predictSkinCancer } from '../services/skinCancerAPI'
import { SkinCancerPrediction, SkinProcessingStep } from '../types'
import SkinUploader from '../components/skin-cancer/SkinUploader'
import SkinProcessor from '../components/skin-cancer/SkinProcessor'
import SkinResults from '../components/skin-cancer/SkinResults'
import Card from '../components/common/Card'

const SkinCancerPage = () => {
  const [selectedImage, setSelectedImage] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [processing, setProcessing] = useState(false)
  const [currentStep, setCurrentStep] = useState<SkinProcessingStep>('preprocessing')
  const [progress, setProgress] = useState(0)
  const [prediction, setPrediction] = useState<SkinCancerPrediction | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleImageSelect = (file: File | null) => {
    if (file) {
      setSelectedImage(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
      }
      reader.readAsDataURL(file)
      setPrediction(null)
      setError(null)
    } else {
      setSelectedImage(null)
      setImagePreview(null)
      setPrediction(null)
    }
  }

  const simulateProcessing = () => {
    const steps: SkinProcessingStep[] = [
      'preprocessing',
      'cnn_analysis',
      'fractalnet_analysis',
      'xgboost_extraction',
      'majority_voting',
      'complete',
    ]

    let stepIndex = 0
    const interval = setInterval(() => {
      if (stepIndex < steps.length) {
        setCurrentStep(steps[stepIndex])
        setProgress(((stepIndex + 1) / steps.length) * 100)
        stepIndex++
      } else {
        clearInterval(interval)
      }
    }, 600) // Update every 600ms

    return interval
  }

  const handleAnalyze = async () => {
    if (!selectedImage) return

    setProcessing(true)
    setError(null)
    setPrediction(null)
    setCurrentStep('preprocessing')
    setProgress(0)

    const processingInterval = simulateProcessing()

    try {
      const result = await predictSkinCancer(selectedImage)
      clearInterval(processingInterval)
      setCurrentStep('complete')
      setProgress(100)
      setPrediction(result)
    } catch (err) {
      clearInterval(processingInterval)
      setError(err instanceof Error ? err.message : 'An error occurred during analysis')
      setCurrentStep('preprocessing')
      setProgress(0)
    } finally {
      setProcessing(false)
    }
  }

  const handleAnalyzeAnother = () => {
    setSelectedImage(null)
    setImagePreview(null)
    setPrediction(null)
    setError(null)
    setCurrentStep('preprocessing')
    setProgress(0)
  }

  return (
    <div className="min-h-screen py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Skin Cancer Detection
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Upload a dermatoscopic image to analyze using our hybrid CNN+FractalNet+XGBoost model
          </p>
        </div>

        {/* Upload Section */}
        {!prediction && (
          <Card className="mb-8">
            <SkinUploader
              onImageSelect={handleImageSelect}
              selectedImage={selectedImage}
              imagePreview={imagePreview}
            />
            {error && (
              <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-800">
                {error}
              </div>
            )}
            {selectedImage && !processing && (
              <div className="mt-6 text-center">
                <button onClick={handleAnalyze} className="btn-primary text-lg px-8 py-3">
                  Analyze Image
                </button>
              </div>
            )}
          </Card>
        )}

        {/* Processing Section */}
        {processing && (
          <Card className="mb-8">
            <SkinProcessor currentStep={currentStep} progress={progress} />
          </Card>
        )}

        {/* Results Section */}
        {prediction && imagePreview && (
          <SkinResults
            prediction={prediction}
            imageUrl={imagePreview}
            onAnalyzeAnother={handleAnalyzeAnother}
          />
        )}

        {/* Dataset Information */}
        {!processing && !prediction && (
          <Card className="mt-8 bg-blue-50">
            <h3 className="text-lg font-semibold mb-4">About HAM10000 Dataset</h3>
            <p className="text-gray-700 mb-4">
              This model is trained on the HAM10000 dataset, containing over 10,000 dermatoscopic
              images of pigmented skin lesions. The dataset includes 7 classes of skin conditions:
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                'Melanoma (mel)',
                'Melanocytic Nevi (nv)',
                'Basal Cell Carcinoma (bcc)',
                'Actinic Keratoses (akiec)',
                'Benign Keratosis (bkl)',
                'Dermatofibroma (df)',
                'Vascular Lesions (vasc)',
              ].map((cls) => (
                <div key={cls} className="bg-white p-2 rounded text-sm">
                  {cls}
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>
    </div>
  )
}

export default SkinCancerPage

