import { useState } from 'react'
import Card from '../components/common/Card'
import { ChevronDown, ChevronUp } from 'lucide-react'

const MethodologyPage = () => {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set())

  const toggleSection = (id: string) => {
    const newSet = new Set(expandedSections)
    if (newSet.has(id)) {
      newSet.delete(id)
    } else {
      newSet.add(id)
    }
    setExpandedSections(newSet)
  }

  const skinSections = [
    {
      id: 'skin-overview',
      title: 'Overview',
      content: (
        <div>
          <p className="mb-4">
            The skin cancer detection system employs a hybrid ensemble approach combining
            three powerful machine learning models: Convolutional Neural Network (CNN),
            FractalNet, and XGBoost. This ensemble leverages the strengths of each model
            to achieve superior classification performance.
          </p>
          <p>
            The system is trained on the HAM10000 dataset, which contains over 10,000
            dermatoscopic images across 7 different skin lesion classes.
          </p>
        </div>
      ),
    },
    {
      id: 'skin-cnn',
      title: 'CNN Architecture',
      content: (
        <div>
          <p className="mb-4">
            The Convolutional Neural Network serves as the primary feature extractor.
            It consists of multiple convolutional layers with ReLU activation functions,
            followed by max-pooling layers for dimensionality reduction.
          </p>
          <div className="bg-gray-50 p-4 rounded-lg mb-4">
            <h4 className="font-semibold mb-2">Key Components:</h4>
            <ul className="list-disc list-inside space-y-1 text-sm">
              <li>Input layer: 224x224x3 (RGB images)</li>
              <li>Convolutional blocks with batch normalization</li>
              <li>Dropout layers for regularization (0.5)</li>
              <li>Fully connected layers for classification</li>
              <li>Softmax output layer for 7-class prediction</li>
            </ul>
          </div>
        </div>
      ),
    },
    {
      id: 'skin-fractal',
      title: 'FractalNet Architecture',
      content: (
        <div>
          <p className="mb-4">
            FractalNet utilizes a fractal architecture that allows for deep networks
            without residual connections. This design enables the model to learn
            hierarchical features at multiple scales.
          </p>
          <div className="bg-gray-50 p-4 rounded-lg mb-4">
            <h4 className="font-semibold mb-2">Architecture Features:</h4>
            <ul className="list-disc list-inside space-y-1 text-sm">
              <li>Fractal expansion blocks for multi-scale feature learning</li>
              <li>Drop-path regularization for improved generalization</li>
              <li>Adaptive pooling layers</li>
              <li>Feature fusion mechanisms</li>
            </ul>
          </div>
        </div>
      ),
    },
    {
      id: 'skin-xgboost',
      title: 'XGBoost Classifier',
      content: (
        <div>
          <p className="mb-4">
            XGBoost (Extreme Gradient Boosting) extracts additional features from the
            CNN and FractalNet outputs and performs gradient boosting classification.
          </p>
          <div className="bg-gray-50 p-4 rounded-lg mb-4">
            <h4 className="font-semibold mb-2">Parameters:</h4>
            <ul className="list-disc list-inside space-y-1 text-sm">
              <li>Learning rate: 0.1</li>
              <li>Max depth: 6</li>
              <li>Number of estimators: 100</li>
              <li>Subsample: 0.8</li>
              <li>Colsample bytree: 0.8</li>
            </ul>
          </div>
        </div>
      ),
    },
    {
      id: 'skin-voting',
      title: 'Majority Voting Mechanism',
      content: (
        <div>
          <p className="mb-4">
            The final prediction is determined through majority voting among the three models.
            Each model independently classifies the input image, and the class receiving
            the most votes is selected as the final prediction.
          </p>
          <p>
            In case of a tie, the prediction with the highest confidence score is selected.
          </p>
        </div>
      ),
    },
  ]

  const lungSections = [
    {
      id: 'lung-overview',
      title: 'Overview',
      content: (
        <div>
          <p className="mb-4">
            The lung cancer detection system uses a sophisticated pipeline called PQCNNet-MWA,
            which combines advanced preprocessing, segmentation, and deep learning techniques
            for accurate nodule detection and classification.
          </p>
          <p>
            The system is trained and validated on two datasets: IQ-OTH/NCCD (1,190 images)
            and LIDC-IDRI (1,018 images).
          </p>
        </div>
      ),
    },
    {
      id: 'lung-saktmf',
      title: 'SAKTMF Preprocessing',
      content: (
        <div>
          <p className="mb-4">
            SAKTMF (Spatial Adaptive Kernel-based Temporal Median Filter) is used for
            motion correction and artifact removal in CT scan images.
          </p>
          <div className="bg-gray-50 p-4 rounded-lg mb-4">
            <h4 className="font-semibold mb-2">Process:</h4>
            <ul className="list-disc list-inside space-y-1 text-sm">
              <li>Motion artifact detection and correction</li>
              <li>Noise reduction using adaptive filtering</li>
              <li>Image enhancement for better contrast</li>
              <li>Normalization for consistent intensity values</li>
            </ul>
          </div>
        </div>
      ),
    },
    {
      id: 'lung-qvrt',
      title: 'Q-VRT Segmentation',
      content: (
        <div>
          <p className="mb-4">
            Q-VRT (Quantized Volume Rendering Technique) performs automatic segmentation
            of lung nodules from CT scan images.
          </p>
          <div className="bg-gray-50 p-4 rounded-lg mb-4">
            <h4 className="font-semibold mb-2">Segmentation Steps:</h4>
            <ul className="list-disc list-inside space-y-1 text-sm">
              <li>Lung region extraction</li>
              <li>Nodule candidate detection</li>
              <li>Volume rendering and quantification</li>
              <li>Region of interest (ROI) identification</li>
            </ul>
          </div>
        </div>
      ),
    },
    {
      id: 'lung-pqcnnet',
      title: 'PQCNNet Architecture',
      content: (
        <div>
          <p className="mb-4">
            PQCNNet combines Pyramid Attention mechanism with Quantum-inspired Convolutional
            Neural Network (QCNN) for feature extraction and classification.
          </p>
          <div className="bg-gray-50 p-4 rounded-lg mb-4">
            <h4 className="font-semibold mb-2">Key Components:</h4>
            <ul className="list-disc list-inside space-y-1 text-sm">
              <li>Pyramid Attention module for multi-scale feature attention</li>
              <li>QCNN layers for quantum-inspired feature extraction</li>
              <li>Feature fusion layers</li>
              <li>Classification head for 3-class prediction (Normal/Benign/Malignant)</li>
            </ul>
          </div>
        </div>
      ),
    },
    {
      id: 'lung-mwa',
      title: 'MWA Optimization',
      content: (
        <div>
          <p className="mb-4">
            MWA (Multi-Window Attention) optimization refines the attention mechanism
            by considering multiple window sizes and scales.
          </p>
          <p>
            This optimization improves the model's ability to detect nodules of various
            sizes and locations within the CT scan.
          </p>
        </div>
      ),
    },
  ]

  const renderSection = (section: { id: string; title: string; content: React.ReactNode }) => {
    const isExpanded = expandedSections.has(section.id)
    return (
      <Card key={section.id} className="mb-4">
        <button
          onClick={() => toggleSection(section.id)}
          className="w-full flex justify-between items-center text-left"
        >
          <h3 className="text-xl font-semibold">{section.title}</h3>
          {isExpanded ? (
            <ChevronUp className="h-6 w-6 text-gray-400" />
          ) : (
            <ChevronDown className="h-6 w-6 text-gray-400" />
          )}
        </button>
        {isExpanded && <div className="mt-4 pt-4 border-t border-gray-200">{section.content}</div>}
      </Card>
    )
  }

  return (
    <div className="min-h-screen py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Methodology
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Detailed explanation of the deep learning architectures and processing
            pipelines used in our cancer detection systems
          </p>
        </div>

        {/* Skin Cancer Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-heading font-bold mb-8 text-primary">
            Skin Cancer Detection Methodology
          </h2>
          <div className="space-y-4">
            {skinSections.map(renderSection)}
          </div>
        </section>

        {/* Lung Cancer Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-heading font-bold mb-8 text-secondary">
            Lung Cancer Detection Methodology
          </h2>
          <div className="space-y-4">
            {lungSections.map(renderSection)}
          </div>
        </section>

        {/* Performance Summary */}
        <Card className="bg-gradient-to-r from-primary to-secondary text-white">
          <h3 className="text-2xl font-bold mb-4">Performance Summary</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-2">Skin Cancer Model</h4>
              <ul className="space-y-1 text-sm">
                <li>Accuracy: 98.69%</li>
                <li>Precision: 98.74%</li>
                <li>Recall: 98.69%</li>
                <li>F1-Score: 98.68%</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Lung Cancer Model (IQ-OTH/NCCD)</h4>
              <ul className="space-y-1 text-sm">
                <li>Accuracy: 99.9%</li>
                <li>Precision: 99.8%</li>
                <li>Recall: 99.6%</li>
                <li>F1-Score: 99.7%</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default MethodologyPage

