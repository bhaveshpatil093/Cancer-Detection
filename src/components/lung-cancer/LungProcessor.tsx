import { LungProcessingStep } from '../../types'
import { Loader2, CheckCircle, Circle } from 'lucide-react'

interface LungProcessorProps {
  currentStep: LungProcessingStep
  progress: number
}

const processingSteps: { step: LungProcessingStep; label: string; description: string }[] = [
  {
    step: 'saktmf_preprocessing',
    label: 'SAKTMF Preprocessing',
    description: 'Motion correction and artifact removal',
  },
  {
    step: 'qvrt_segmentation',
    label: 'Q-VRT Segmentation',
    description: 'Nodule detection and region segmentation',
  },
  {
    step: 'pqcnnet_extraction',
    label: 'PQCNNet Feature Extraction',
    description: 'Pyramid Attention + QCNN feature extraction',
  },
  {
    step: 'mwa_optimization',
    label: 'MWA Optimization',
    description: 'Multi-Window Attention optimization',
  },
  {
    step: 'classification',
    label: 'Classification',
    description: 'Final classification decision',
  },
  {
    step: 'complete',
    label: 'Complete',
    description: 'Analysis finished',
  },
]

const LungProcessor = ({ currentStep, progress }: LungProcessorProps) => {
  const getStepIndex = (step: LungProcessingStep): number => {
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
            className="bg-secondary h-2 rounded-full transition-all duration-300"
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
                  ? 'border-secondary bg-secondary/5'
                  : isCompleted
                  ? 'border-green-200 bg-green-50'
                  : 'border-gray-200 bg-gray-50'
              }`}
            >
              <div className="mr-4 mt-1">
                {isCompleted ? (
                  <CheckCircle className="h-6 w-6 text-green-600" />
                ) : isActive ? (
                  <Loader2 className="h-6 w-6 text-secondary animate-spin" />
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

export default LungProcessor

