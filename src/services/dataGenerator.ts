import { SkinCancerPrediction, LungCancerPrediction, SkinCancerClass } from '../types'

// Generate realistic skin cancer prediction
export const generateSkinCancerPrediction = (
  _imageFile: File
): Promise<SkinCancerPrediction> => {
  return new Promise((resolve) => {
    // Simulate processing delay
    setTimeout(() => {
      // Generate realistic probabilities (they should sum to ~1.0)
      const classes: SkinCancerClass[] = ['mel', 'nv', 'bcc', 'akiec', 'bkl', 'df', 'vasc']
      const probabilities: Record<SkinCancerClass, number> = {
        mel: 0.15,
        nv: 0.35,
        bcc: 0.12,
        akiec: 0.08,
        bkl: 0.20,
        df: 0.05,
        vasc: 0.05,
      }

      // Randomize slightly for realism
      const randomFactor = 0.1
      classes.forEach((cls) => {
        probabilities[cls] = Math.max(0, probabilities[cls] + (Math.random() - 0.5) * randomFactor)
      })

      // Normalize
      const sum = Object.values(probabilities).reduce((a, b) => a + b, 0)
      Object.keys(probabilities).forEach((key) => {
        probabilities[key as SkinCancerClass] /= sum
      })

      // Determine prediction (highest probability)
      const prediction = Object.entries(probabilities).reduce((a, b) =>
        probabilities[a[0] as SkinCancerClass] > probabilities[b[0] as SkinCancerClass] ? a : b
      )[0] as SkinCancerClass

      const confidence = probabilities[prediction]

      // Generate voting details
      const voting_details = {
        cnn_vote: prediction,
        fractalnet_vote: prediction,
        xgboost_vote: prediction,
      }

      // Generate confusion matrix (7x7)
      const confusion_matrix = Array(7)
        .fill(0)
        .map(() => Array(7).fill(0).map(() => Math.floor(Math.random() * 100)))

      resolve({
        prediction,
        confidence: Math.round(confidence * 100) / 100,
        all_probabilities: probabilities,
        voting_details,
        processing_time: 3.5 + Math.random() * 1.5,
        confusion_matrix,
      })
    }, 2000 + Math.random() * 2000) // 2-4 seconds
  })
}

// Generate realistic lung cancer prediction
export const generateLungCancerPrediction = (
  _imageFile: File
): Promise<LungCancerPrediction> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Generate probabilities
      const probabilities = {
        Normal: 0.1 + Math.random() * 0.2,
        Benign: 0.2 + Math.random() * 0.3,
        Malignant: 0.4 + Math.random() * 0.3,
      }

      // Normalize
      const sum = Object.values(probabilities).reduce((a, b) => a + b, 0)
      Object.keys(probabilities).forEach((key) => {
        probabilities[key as keyof typeof probabilities] /= sum
      })

      // Determine classification
      const classification = Object.entries(probabilities).reduce((a, b) =>
        probabilities[a[0] as keyof typeof probabilities] >
        probabilities[b[0] as keyof typeof probabilities]
          ? a
          : b
      )[0] as 'Normal' | 'Benign' | 'Malignant'

      const confidence = probabilities[classification]

      // Generate mock base64 images (simplified - in real app, these would be actual processed images)
      const segmentation_mask = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=='
      const attention_map = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg=='

      resolve({
        classification,
        confidence: Math.round(confidence * 100) / 100,
        probabilities,
        segmentation_mask,
        attention_map,
        processing_steps: {
          saktmf_time: 0.8 + Math.random() * 0.4,
          qvrt_time: 1.2 + Math.random() * 0.5,
          pqcnnet_time: 1.5 + Math.random() * 0.6,
          mwa_time: 0.5 + Math.random() * 0.3,
        },
      })
    }, 3000 + Math.random() * 2000) // 3-5 seconds
  })
}

