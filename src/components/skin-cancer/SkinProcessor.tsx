import { SkinProcessingStep } from '../../types'
import { Loader2, CheckCircle, Circle } from 'lucide-react'

interface SkinProcessorProps {
  currentStep: SkinProcessingStep
  progress: number
}

const processingSteps: { step: SkinProcessingStep; label: string; description: string }[] = [
  {
    step: 'preprocessing',
    label: 'Preprocessing',
    description: 'Data augmentation and normalization',
  },
  {
    step: 'cnn_analysis',
    label: 'CNN Analysis',
    description: 'Convolutional neural network feature extraction',
  },
  {
    step: 'fractalnet_analysis',
    label: 'FractalNet Analysis',
    description: 'Fractal architecture pattern recognition',
  },
  {
    step: 'xgboost_extraction',
    label: 'XGBoost Classification',
    description: 'Gradient boosting feature extraction',
  },
  {
    step: 'majority_voting',
    label: 'Majority Voting',
    description: 'Ensemble prediction aggregation',
  },
  {
    step: 'complete',
    label: 'Complete',
    description: 'Analysis finished',
  },
]

const SkinProcessor = ({ currentStep, progress }: SkinProcessorProps) => {
  const getStepIndex = (step: SkinProcessingStep): number => {
    return processingSteps.findIndex((s) => s.step === step)
  }

  const currentIndex = getStepIndex(currentStep)

  return (
    <div className="w-full">
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-lg font-semibold">Processing Progress</h3>
          <span className="text-sm text-gray-600">{Math.round(progress)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-primary h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="space-y-4">
        {processingSteps.map((stepInfo, index) => {
          const isCompleted = index < currentIndex
          const isCurrent = index === currentIndex && currentStep !== 'complete'
          const isActive = isCurrent || (currentStep === 'complete' && index === processingSteps.length - 1)

          return (
            <div
              key={stepInfo.step}
              className={`flex items-start p-4 rounded-lg border-2 transition-all ${
                isActive
                  ? 'border-primary bg-primary/5'
                  : isCompleted
                  ? 'border-green-200 bg-green-50'
                  : 'border-gray-200 bg-gray-50'
              }`}
            >
              <div className="mr-4 mt-1">
                {isCompleted ? (
                  <CheckCircle className="h-6 w-6 text-green-600" />
                ) : isActive ? (
                  <Loader2 className="h-6 w-6 text-primary animate-spin" />
                ) : (
                  <Circle className="h-6 w-6 text-gray-400" />
                )}
              </div>
              <div className="flex-grow">
                <div className="font-semibold text-gray-900">{stepInfo.label}</div>
                <div className="text-sm text-gray-600">{stepInfo.description}</div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default SkinProcessor

