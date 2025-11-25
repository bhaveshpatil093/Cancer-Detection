import { Link } from 'react-router-dom'
import { Activity, Shield, Zap, TrendingUp, ChevronDown, CheckCircle } from 'lucide-react'
import Button from '../components/common/Button'
import Card from '../components/common/Card'
import { useState } from 'react'

const HomePage = () => {
  const [expandedSection, setExpandedSection] = useState<string | null>(null)

  const methodologySections = [
    {
      id: 'skin',
      title: 'Skin Cancer Detection',
      description: 'Hybrid CNN+FractalNet+XGBoost ensemble model',
      details: [
        'Deep Convolutional Neural Network (CNN) for feature extraction',
        'FractalNet architecture for enhanced pattern recognition',
        'XGBoost classifier for final classification',
        'Majority voting mechanism for robust predictions',
        'Trained on HAM10000 dataset with 7 cancer types',
      ],
    },
    {
      id: 'lung',
      title: 'Lung Cancer Detection',
      description: 'PQCNNet-MWA pipeline with advanced preprocessing',
      details: [
        'SAKTMF preprocessing for motion correction',
        'Q-VRT segmentation for nodule detection',
        'PQCNNet with Pyramid Attention and QCNN',
        'MWA optimization algorithm',
        'Trained on IQ-OTH/NCCD and LIDC-IDRI datasets',
      ],
    },
  ]

  const metrics = [
    { label: 'Skin Cancer Accuracy', value: '98.69%', color: 'text-primary' },
    { label: 'Lung Cancer Accuracy', value: '99.9%', color: 'text-secondary' },
    { label: 'Precision', value: '99.8%', color: 'text-green-600' },
    { label: 'Recall', value: '99.6%', color: 'text-blue-600' },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary via-primary-dark to-secondary text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <Activity className="h-20 w-20" />
            </div>
            <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6">
              Advanced Cancer Detection System
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-blue-100">
              AI-powered medical imaging for early detection of skin and lung cancer
              using state-of-the-art deep learning models
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/select">
                <Button variant="secondary" className="text-lg px-8 py-4">
                  Start Detection
                </Button>
              </Link>
              <Link to="/methodology">
                <Button variant="outline" className="text-lg px-8 py-4 bg-white/10 border-white text-white hover:bg-white hover:text-primary">
                  Learn More
                </Button>
              </Link>
            </div>
            <div className="mt-12 flex justify-center">
              <ChevronDown className="h-8 w-8 animate-bounce" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-heading font-bold text-center mb-12">
            Key Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
              <div className="flex items-center mb-4">
                <Shield className="h-10 w-10 text-primary mr-4" />
                <h3 className="text-xl font-semibold">High Accuracy</h3>
              </div>
              <p className="text-gray-600">
                State-of-the-art models achieving over 98% accuracy in cancer detection
                across multiple datasets and cancer types.
              </p>
            </Card>
            <Card>
              <div className="flex items-center mb-4">
                <Zap className="h-10 w-10 text-secondary mr-4" />
                <h3 className="text-xl font-semibold">Fast Processing</h3>
              </div>
              <p className="text-gray-600">
                Real-time analysis with optimized pipelines delivering results
                in seconds, not minutes.
              </p>
            </Card>
            <Card>
              <div className="flex items-center mb-4">
                <TrendingUp className="h-10 w-10 text-green-600 mr-4" />
                <h3 className="text-xl font-semibold">Research-Backed</h3>
              </div>
              <p className="text-gray-600">
                Based on peer-reviewed research with comprehensive validation
                and performance metrics.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Methodology Overview */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-heading font-bold text-center mb-12">
            Methodology Overview
          </h2>
          <div className="space-y-4">
            {methodologySections.map((section) => (
              <Card key={section.id}>
                <button
                  onClick={() =>
                    setExpandedSection(expandedSection === section.id ? null : section.id)
                  }
                  className="w-full text-left"
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="text-xl font-semibold mb-2">{section.title}</h3>
                      <p className="text-gray-600">{section.description}</p>
                    </div>
                    <ChevronDown
                      className={`h-6 w-6 text-gray-400 transition-transform ${
                        expandedSection === section.id ? 'transform rotate-180' : ''
                      }`}
                    />
                  </div>
                </button>
                {expandedSection === section.id && (
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <ul className="space-y-2">
                      {section.details.map((detail, index) => (
                        <li key={index} className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-700">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Performance Metrics */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-heading font-bold text-center mb-12">
            Performance Metrics
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {metrics.map((metric, index) => (
              <Card key={index} className="text-center">
                <div className={`text-4xl font-bold mb-2 ${metric.color}`}>
                  {metric.value}
                </div>
                <div className="text-sm text-gray-600">{metric.label}</div>
              </Card>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/performance">
              <Button variant="outline">View Detailed Metrics</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-heading font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Upload an image and experience our advanced cancer detection system
          </p>
          <Link to="/select">
            <Button variant="secondary" className="text-lg px-8 py-4">
              Start Detection Now
            </Button>
          </Link>
        </div>
      </section>

      {/* Disclaimer Banner */}
      <section className="py-8 bg-amber-50 border-t border-amber-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-start">
            <Shield className="h-6 w-6 text-amber-600 mr-3 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm text-amber-900">
                <strong>Important:</strong> This system is for research and demonstration
                purposes only. It is not intended for clinical diagnosis. Please consult
                a qualified healthcare professional for medical advice.
              </p>
              <Link to="/disclaimer" className="text-sm text-amber-700 hover:text-amber-900 underline mt-2 inline-block">
                Read full disclaimer
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage

