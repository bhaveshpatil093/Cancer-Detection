import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'
import { SkinCancerPrediction, LungCancerPrediction } from '../types'

export const generateSkinCancerReport = async (
  prediction: SkinCancerPrediction,
  imageUrl: string,
  className: string
): Promise<void> => {
  const doc = new jsPDF()
  const pageWidth = doc.internal.pageSize.getWidth()
  const pageHeight = doc.internal.pageSize.getHeight()

  // Title
  doc.setFontSize(20)
  doc.text('Skin Cancer Detection Report', pageWidth / 2, 20, { align: 'center' })

  // Date
  doc.setFontSize(10)
  doc.text(`Generated: ${new Date().toLocaleString()}`, pageWidth / 2, 30, { align: 'center' })

  // Image
  try {
    const img = new Image()
    img.src = imageUrl
    await new Promise((resolve) => {
      img.onload = resolve
    })
    const imgWidth = 80
    const imgHeight = (img.height / img.width) * imgWidth
    doc.addImage(imageUrl, 'JPEG', (pageWidth - imgWidth) / 2, 40, imgWidth, imgHeight)
  } catch (error) {
    doc.text('Image could not be loaded', pageWidth / 2, 50, { align: 'center' })
  }

  // Diagnosis
  let yPos = 130
  doc.setFontSize(16)
  doc.text('Diagnosis', 20, yPos)
  yPos += 10
  doc.setFontSize(12)
  doc.text(`Classification: ${className}`, 20, yPos)
  yPos += 8
  doc.text(`Confidence: ${(prediction.confidence * 100).toFixed(2)}%`, 20, yPos)

  // Probabilities
  yPos += 15
  doc.setFontSize(14)
  doc.text('Class Probabilities', 20, yPos)
  yPos += 10
  doc.setFontSize(10)
  Object.entries(prediction.all_probabilities).forEach(([cls, prob]) => {
    doc.text(`${cls}: ${(prob * 100).toFixed(2)}%`, 20, yPos)
    yPos += 7
  })

  // Voting Details
  yPos += 5
  doc.setFontSize(14)
  doc.text('Model Voting', 20, yPos)
  yPos += 10
  doc.setFontSize(10)
  doc.text(`CNN: ${prediction.voting_details.cnn_vote}`, 20, yPos)
  yPos += 7
  doc.text(`FractalNet: ${prediction.voting_details.fractalnet_vote}`, 20, yPos)
  yPos += 7
  doc.text(`XGBoost: ${prediction.voting_details.xgboost_vote}`, 20, yPos)

  // Disclaimer
  yPos = pageHeight - 40
  doc.setFontSize(8)
  doc.text(
    'This report is for research and demonstration purposes only.',
    pageWidth / 2,
    yPos,
    { align: 'center', maxWidth: pageWidth - 40 }
  )
  yPos += 5
  doc.text(
    'It is not intended for clinical diagnosis. Please consult a qualified healthcare professional.',
    pageWidth / 2,
    yPos,
    { align: 'center', maxWidth: pageWidth - 40 }
  )

  doc.save(`skin-cancer-report-${Date.now()}.pdf`)
}

export const generateLungCancerReport = async (
  prediction: LungCancerPrediction,
  imageUrl: string
): Promise<void> => {
  const doc = new jsPDF()
  const pageWidth = doc.internal.pageSize.getWidth()
  const pageHeight = doc.internal.pageSize.getHeight()

  // Title
  doc.setFontSize(20)
  doc.text('Lung Cancer Detection Report', pageWidth / 2, 20, { align: 'center' })

  // Date
  doc.setFontSize(10)
  doc.text(`Generated: ${new Date().toLocaleString()}`, pageWidth / 2, 30, { align: 'center' })

  // Image
  try {
    const img = new Image()
    img.src = imageUrl
    await new Promise((resolve) => {
      img.onload = resolve
    })
    const imgWidth = 80
    const imgHeight = (img.height / img.width) * imgWidth
    doc.addImage(imageUrl, 'JPEG', (pageWidth - imgWidth) / 2, 40, imgWidth, imgHeight)
  } catch (error) {
    doc.text('Image could not be loaded', pageWidth / 2, 50, { align: 'center' })
  }

  // Diagnosis
  let yPos = 130
  doc.setFontSize(16)
  doc.text('Diagnosis', 20, yPos)
  yPos += 10
  doc.setFontSize(12)
  doc.text(`Classification: ${prediction.classification}`, 20, yPos)
  yPos += 8
  doc.text(`Confidence: ${(prediction.confidence * 100).toFixed(2)}%`, 20, yPos)

  // Probabilities
  yPos += 15
  doc.setFontSize(14)
  doc.text('Class Probabilities', 20, yPos)
  yPos += 10
  doc.setFontSize(10)
  Object.entries(prediction.probabilities).forEach(([cls, prob]) => {
    doc.text(`${cls}: ${(prob * 100).toFixed(2)}%`, 20, yPos)
    yPos += 7
  })

  // Processing Steps
  yPos += 5
  doc.setFontSize(14)
  doc.text('Processing Times', 20, yPos)
  yPos += 10
  doc.setFontSize(10)
  doc.text(`SAKTMF: ${prediction.processing_steps.saktmf_time.toFixed(2)}s`, 20, yPos)
  yPos += 7
  doc.text(`Q-VRT: ${prediction.processing_steps.qvrt_time.toFixed(2)}s`, 20, yPos)
  yPos += 7
  doc.text(`PQCNNet: ${prediction.processing_steps.pqcnnet_time.toFixed(2)}s`, 20, yPos)
  yPos += 7
  doc.text(`MWA: ${prediction.processing_steps.mwa_time.toFixed(2)}s`, 20, yPos)

  // Disclaimer
  yPos = pageHeight - 40
  doc.setFontSize(8)
  doc.text(
    'This report is for research and demonstration purposes only.',
    pageWidth / 2,
    yPos,
    { align: 'center', maxWidth: pageWidth - 40 }
  )
  yPos += 5
  doc.text(
    'It is not intended for clinical diagnosis. Please consult a qualified healthcare professional.',
    pageWidth / 2,
    yPos,
    { align: 'center', maxWidth: pageWidth - 40 }
  )

  doc.save(`lung-cancer-report-${Date.now()}.pdf`)
}

