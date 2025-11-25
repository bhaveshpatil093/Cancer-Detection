import { LungCancerPrediction } from '../types'
import { generateLungCancerPrediction } from './dataGenerator'

export const predictLungCancer = async (
  imageFile: File
): Promise<LungCancerPrediction> => {
  // Validate file
  const validTypes = ['image/jpeg', 'image/png', 'image/dicom', 'application/dicom']
  if (!validTypes.some(type => imageFile.type.includes(type) || imageFile.name.toLowerCase().endsWith('.dcm'))) {
    throw new Error('Invalid file type. Please upload a DICOM, JPG, or PNG file.')
  }

  if (imageFile.size > 50 * 1024 * 1024) {
    throw new Error('File size too large. Maximum size is 50MB.')
  }

  // Simulate API call with realistic delay
  return generateLungCancerPrediction(imageFile)
}

export const getLungCancerDatasetInfo = () => {
  return {
    iqoth: {
      name: 'IQ-OTH/NCCD',
      description: 'Iraq-Oncology Teaching Hospital/National Center for Cancer Diseases',
      size: 1190,
      classes: 3,
      source: 'IQ-OTH/NCCD',
      citation: 'IQ-OTH/NCCD Lung Cancer Dataset',
    },
    lidc: {
      name: 'LIDC-IDRI',
      description: 'Lung Image Database Consortium and Image Database Resource Initiative',
      size: 1018,
      classes: 3,
      source: 'National Cancer Institute',
      citation: 'Armato III, S. G., et al. (2011). The Lung Image Database Consortium (LIDC) and Image Database Resource Initiative (IDRI): a completed reference database of lung nodules on CT scans. Medical Physics, 38(2), 915-931.',
    },
  }
}

