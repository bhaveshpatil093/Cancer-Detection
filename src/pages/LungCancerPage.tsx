import { useState } from 'react'
import { predictLungCancer } from '../services/lungCancerAPI'
import { LungCancerPrediction, LungProcessingStep } from '../types'
import LungUploader from '../components/lung-cancer/LungUploader'
import LungProcessor from '../components/lung-cancer/LungProcessor'
import LungResults from '../components/lung-cancer/LungResults'
import Card from '../components/common/Card'

const LungCancerPage = () => {
  const [selectedImage, setSelectedImage] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [processing, setProcessing] = useState(false)
  const [currentStep, setCurrentStep] = useState<LungProcessingStep>('saktmf_preprocessing')
  const [progress, setProgress] = useState(0)
  const [prediction, setPrediction] = useState<LungCancerPrediction | null>(null)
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
    const steps: LungProcessingStep[] = [
      'saktmf_preprocessing',
      'qvrt_segmentation',
      'pqcnnet_extraction',
      'mwa_optimization',
      'classification',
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
    }, 800) // Update every 800ms

    return interval
  }

  const handleAnalyze = async () => {
    if (!selectedImage) return

    setProcessing(true)
    setError(null)
    setPrediction(null)
    setCurrentStep('saktmf_preprocessing')
    setProgress(0)

    const processingInterval = simulateProcessing()

    try {
      const result = await predictLungCancer(selectedImage)
      clearInterval(processingInterval)
      setCurrentStep('complete')
      setProgress(100)
      setPrediction(result)
    } catch (err) {
      clearInterval(processingInterval)
      setError(err instanceof Error ? err.message : 'An error occurred during analysis')
      setCurrentStep('saktmf_preprocessing')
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
    setCurrentStep('saktmf_preprocessing')
    setProgress(0)
  }

  return (
    <div className="min-h-screen py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Lung Cancer Detection
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Upload a CT scan image to analyze using our PQCNNet-MWA pipeline
          </p>
        </div>

        {/* Upload Section */}
        {!prediction && (
          <Card className="mb-8">
            <LungUploader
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
                <button onClick={handleAnalyze} className="btn-secondary text-lg px-8 py-3">
                  Analyze CT Scan
                </button>
              </div>
            )}
          </Card>
        )}

        {/* Processing Section */}
        {processing && (
          <Card className="mb-8">
            <LungProcessor currentStep={currentStep} progress={progress} />
          </Card>
        )}

        {/* Results Section */}
        {prediction && imagePreview && (
          <LungResults
            prediction={prediction}
            imageUrl={imagePreview}
            onAnalyzeAnother={handleAnalyzeAnother}
          />
        )}

        {/* Dataset Information */}
        {!processing && !prediction && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <Card className="bg-blue-50">
              <h3 className="text-lg font-semibold mb-4">IQ-OTH/NCCD Dataset</h3>
              <p className="text-gray-700 mb-4">
                The Iraq-Oncology Teaching Hospital/National Center for Cancer Diseases dataset
                contains 1,190 CT scan images with three classes:
              </p>
              <ul className="space-y-2">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-green-600 rounded-full mr-2"></span>
                  Normal
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-amber-600 rounded-full mr-2"></span>
                  Benign
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-red-600 rounded-full mr-2"></span>
                  Malignant
                </li>
              </ul>
            </Card>
            <Card className="bg-purple-50">
              <h3 className="text-lg font-semibold mb-4">LIDC-IDRI Dataset</h3>
              <p className="text-gray-700 mb-4">
                The Lung Image Database Consortium and Image Database Resource Initiative
                provides 1,018 annotated CT scans for validation and testing.
              </p>
              <p className="text-sm text-gray-600">
                This dataset is widely used in lung cancer research and provides
                comprehensive annotations for nodule detection and classification.
              </p>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}

export default LungCancerPage

