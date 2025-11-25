import Card from '../components/common/Card'
import { Shield, Lock, FileText, AlertTriangle } from 'lucide-react'

const DisclaimerPage = () => {
  return (
    <div className="min-h-screen py-12 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Shield className="h-16 w-16 text-primary mx-auto mb-4" />
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Disclaimer & Ethics
          </h1>
          <p className="text-xl text-gray-600">
            Important information about the use of this system
          </p>
        </div>

        {/* Medical Disclaimer */}
        <Card className="mb-8 border-2 border-red-200 bg-red-50">
          <div className="flex items-start">
            <AlertTriangle className="h-8 w-8 text-red-600 mr-4 flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-2xl font-bold text-red-900 mb-4">Medical Disclaimer</h2>
              <div className="space-y-4 text-red-900">
                <p className="font-semibold text-lg">
                  This system is for research and demonstration purposes only.
                </p>
                <p>
                  The Cancer Detection System is a research tool developed for academic
                  and educational purposes. It is NOT intended for clinical diagnosis,
                  treatment, or any medical decision-making.
                </p>
                <p>
                  <strong>DO NOT</strong> use the results from this system to make medical
                  decisions, self-diagnose, or replace professional medical advice.
                </p>
                <p>
                  Always consult with qualified healthcare professionals, including
                  dermatologists, pulmonologists, oncologists, or other licensed medical
                  practitioners for any health concerns or diagnostic needs.
                </p>
                <p>
                  The developers, researchers, and institutions associated with this
                  system assume no liability for any decisions made based on the output
                  of this system.
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Privacy Policy */}
        <Card className="mb-8">
          <div className="flex items-start mb-6">
            <Lock className="h-8 w-8 text-primary mr-4 flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-2xl font-bold mb-4">Privacy Policy</h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  <strong>Data Handling:</strong> This demonstration system processes
                  images locally in your browser. No images or personal data are
                  transmitted to external servers or stored permanently.
                </p>
                <p>
                  <strong>Image Processing:</strong> All image analysis is performed
                  using simulated/mock algorithms for demonstration purposes. In a
                  production environment, images would be processed securely with
                  appropriate encryption and access controls.
                </p>
                <p>
                  <strong>No Data Collection:</strong> We do not collect, store, or
                  transmit any personal information, medical images, or analysis results
                  from users of this demonstration system.
                </p>
                <p>
                  <strong>Browser Storage:</strong> Some information may be stored locally
                  in your browser (localStorage) for session management, but this does
                  not include any medical images or sensitive data.
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Ethical Considerations */}
        <Card className="mb-8">
          <div className="flex items-start mb-6">
            <FileText className="h-8 w-8 text-secondary mr-4 flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-2xl font-bold mb-4">Ethical Considerations</h2>
              <div className="space-y-4 text-gray-700">
                <div>
                  <h3 className="font-semibold mb-2">Research Ethics</h3>
                  <p>
                    This system is based on research conducted in accordance with
                    ethical guidelines for medical AI research. All datasets used for
                    training have been properly anonymized and used with appropriate
                    permissions.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Bias and Fairness</h3>
                  <p>
                    While we strive for accuracy, AI models may exhibit biases based on
                    the training data. The models have been trained on specific datasets
                    (HAM10000, IQ-OTH/NCCD, LIDC-IDRI) and may not generalize equally
                    well to all populations or imaging conditions.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Transparency</h3>
                  <p>
                    We are committed to transparency in AI for healthcare. The methodology
                    and performance metrics are openly documented. However, this is a
                    demonstration system and does not represent a production-ready medical
                    device.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold mb-2">Responsible Use</h3>
                  <p>
                    This tool should be used responsibly and only for its intended
                    research and educational purposes. Misuse of medical AI systems can
                    have serious consequences.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Regulatory Compliance */}
        <Card className="mb-8 bg-blue-50">
          <h2 className="text-2xl font-bold mb-4">Regulatory Compliance</h2>
          <div className="space-y-4 text-gray-700">
            <p>
              <strong>FDA/Medical Device Status:</strong> This system is NOT approved
              by the U.S. Food and Drug Administration (FDA) or any other regulatory
              body as a medical device. It is not cleared for clinical use.
            </p>
            <p>
              <strong>HIPAA Compliance:</strong> While this demonstration system does
              not store or transmit health information, any production system would need
              to comply with the Health Insurance Portability and Accountability Act
              (HIPAA) and other applicable health data protection regulations.
            </p>
            <p>
              <strong>International Regulations:</strong> Medical AI systems are subject
              to various international regulations (e.g., EU MDR, CE marking). This
              system does not meet these regulatory requirements.
            </p>
          </div>
        </Card>

        {/* Limitations */}
        <Card>
          <h2 className="text-2xl font-bold mb-4">System Limitations</h2>
          <div className="space-y-4 text-gray-700">
            <ul className="list-disc list-inside space-y-2">
              <li>
                This is a demonstration system with simulated/mock predictions. Real
                model performance may vary.
              </li>
              <li>
                The system is trained on specific datasets and may not perform well on
                images from different sources, populations, or imaging conditions.
              </li>
              <li>
                Image quality, resolution, and acquisition parameters can significantly
                affect results.
              </li>
              <li>
                The system cannot replace the expertise and judgment of trained medical
                professionals.
              </li>
              <li>
                False positives and false negatives are possible, as with any diagnostic
                tool.
              </li>
              <li>
                The system does not provide treatment recommendations or prognosis
                information.
              </li>
            </ul>
          </div>
        </Card>

        {/* Acknowledgment */}
        <div className="mt-8 text-center text-gray-600 text-sm">
          <p>
            By using this system, you acknowledge that you have read, understood, and
            agree to the terms outlined in this disclaimer.
          </p>
        </div>
      </div>
    </div>
  )
}

export default DisclaimerPage

