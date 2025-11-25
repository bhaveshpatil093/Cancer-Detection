import { Link } from 'react-router-dom'
import { Activity, Image, Clock, TrendingUp, CheckCircle } from 'lucide-react'
import Card from '../components/common/Card'

const SelectionPage = () => {
  const detectionTypes = [
    {
      id: 'skin',
      title: 'Skin Cancer Detection',
      description: 'Analyze dermatoscopic images using hybrid CNN+FractalNet+XGBoost model',
      icon: Activity,
      route: '/skin-cancer',
      color: 'primary',
      formats: ['JPG', 'PNG'],
      processingTime: '2-4 seconds',
      accuracy: '98.69%',
      classes: 7,
      classList: [
        'Melanoma',
        'Melanocytic Nevi',
        'Basal Cell Carcinoma',
        'Actinic Keratoses',
        'Benign Keratosis',
        'Dermatofibroma',
        'Vascular Lesions',
      ],
    },
    {
      id: 'lung',
      title: 'Lung Cancer Detection',
      description: 'Detect and classify lung cancer from CT scans using PQCNNet-MWA pipeline',
      icon: Image,
      route: '/lung-cancer',
      color: 'secondary',
      formats: ['DICOM', 'JPG', 'PNG'],
      processingTime: '3-5 seconds',
      accuracy: '99.9%',
      classes: 3,
      classList: ['Normal', 'Benign', 'Malignant'],
    },
  ]

  return (
    <div className="min-h-screen py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Select Detection Type
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose the type of cancer detection you want to perform. Each system uses
            state-of-the-art deep learning models optimized for specific imaging modalities.
          </p>
        </div>

        {/* Detection Type Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {detectionTypes.map((type) => {
            const Icon = type.icon
            const isPrimary = type.color === 'primary'
            return (
              <Card key={type.id} className="hover:scale-105 transition-transform duration-200">
                <div className="flex items-start mb-6">
                  <div
                    className={`p-4 rounded-lg mr-4 flex-shrink-0 ${
                      isPrimary ? 'bg-primary/10' : 'bg-secondary/10'
                    }`}
                  >
                    <Icon className={`h-10 w-10 ${isPrimary ? 'text-primary' : 'text-secondary'}`} />
                  </div>
                  <div className="flex-grow">
                    <h2 className="text-2xl font-heading font-bold mb-2">
                      {type.title}
                    </h2>
                    <p className="text-gray-600">{type.description}</p>
                  </div>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <div className="text-sm text-gray-600 mb-1">Supported Formats</div>
                    <div className="font-semibold">{type.formats.join(', ')}</div>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <div className="text-sm text-gray-600 mb-1">Processing Time</div>
                    <div className="font-semibold flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {type.processingTime}
                    </div>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <div className="text-sm text-gray-600 mb-1">Accuracy</div>
                    <div className="font-semibold flex items-center text-green-600">
                      <TrendingUp className="h-4 w-4 mr-1" />
                      {type.accuracy}
                    </div>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <div className="text-sm text-gray-600 mb-1">Classes</div>
                    <div className="font-semibold">{type.classes} types</div>
                  </div>
                </div>

                {/* Class List */}
                <div className="mb-6">
                  <div className="text-sm font-semibold text-gray-700 mb-2">
                    Detection Classes:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {type.classList.map((cls, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium"
                      >
                        {cls}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA Button */}
                <Link to={type.route} className="block">
                  <button
                    className={`w-full py-3 px-6 rounded-lg font-semibold text-white transition-colors duration-200 flex items-center justify-center ${
                      isPrimary
                        ? 'bg-primary hover:bg-primary-dark'
                        : 'bg-secondary hover:bg-secondary-dark'
                    }`}
                  >
                    <span>Start {type.title}</span>
                    <CheckCircle className="h-5 w-5 ml-2" />
                  </button>
                </Link>
              </Card>
            )
          })}
        </div>

        {/* Additional Info */}
        <Card className="bg-blue-50 border-2 border-blue-200">
          <div className="flex items-start">
            <Activity className="h-6 w-6 text-blue-600 mr-3 mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-blue-900 mb-2">
                Need Help Choosing?
              </h3>
              <p className="text-blue-800 text-sm mb-4">
                <strong>Skin Cancer Detection:</strong> Use for dermatoscopic images of skin
                lesions. Best for identifying melanoma, nevi, and other skin conditions.
              </p>
              <p className="text-blue-800 text-sm">
                <strong>Lung Cancer Detection:</strong> Use for CT scan images of the chest.
                Optimized for detecting lung nodules and classifying them as normal, benign, or malignant.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default SelectionPage

