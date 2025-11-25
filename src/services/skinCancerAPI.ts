import { SkinCancerPrediction } from '../types'
import { generateSkinCancerPrediction } from './dataGenerator'

export const predictSkinCancer = async (
  imageFile: File
): Promise<SkinCancerPrediction> => {
  // Validate file
  if (!imageFile.type.startsWith('image/')) {
    throw new Error('Invalid file type. Please upload an image file.')
  }

  if (imageFile.size > 10 * 1024 * 1024) {
    throw new Error('File size too large. Maximum size is 10MB.')
  }

  // Simulate API call with realistic delay
  return generateSkinCancerPrediction(imageFile)
}

export const getSkinCancerDatasetInfo = () => {
  return {
    name: 'HAM10000',
    description: 'Human Against Machine with 10000 training images',
    size: 10015,
    classes: 7,
    source: 'Harvard Medical School',
    citation: 'Tschandl, P., et al. (2018). The HAM10000 dataset, a large collection of multi-source dermatoscopic images of common pigmented skin lesions. Scientific Data, 5(1), 1-9.',
  }
}

