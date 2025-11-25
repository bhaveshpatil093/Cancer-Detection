// Skin Cancer Types
export type SkinCancerClass = 
  | 'mel' // Melanoma
  | 'nv'  // Melanocytic nevi
  | 'bcc' // Basal cell carcinoma
  | 'akiec' // Actinic keratoses
  | 'bkl' // Benign keratosis
  | 'df'  // Dermatofibroma
  | 'vasc'; // Vascular lesions

export interface SkinCancerPrediction {
  prediction: SkinCancerClass;
  confidence: number;
  all_probabilities: Record<SkinCancerClass, number>;
  voting_details: {
    cnn_vote: SkinCancerClass;
    fractalnet_vote: SkinCancerClass;
    xgboost_vote: SkinCancerClass;
  };
  processing_time: number;
  confusion_matrix: number[][];
}

export interface SkinCancerClassInfo {
  code: SkinCancerClass;
  name: string;
  description: string;
  risk: 'high' | 'medium' | 'low';
}

// Lung Cancer Types
export type LungCancerClass = 'Normal' | 'Benign' | 'Malignant';

export interface LungCancerPrediction {
  classification: LungCancerClass;
  confidence: number;
  probabilities: Record<LungCancerClass, number>;
  segmentation_mask: string; // base64
  attention_map: string; // base64
  processing_steps: {
    saktmf_time: number;
    qvrt_time: number;
    pqcnnet_time: number;
    mwa_time: number;
  };
}

// Performance Metrics
export interface PerformanceMetrics {
  accuracy: number;
  precision: number;
  recall: number;
  f1Score: number;
  specificity: number;
}

export interface DatasetInfo {
  name: string;
  description: string;
  size: number;
  classes: number;
  source: string;
  citation: string;
}

// Processing Steps
export type SkinProcessingStep = 
  | 'preprocessing'
  | 'cnn_analysis'
  | 'fractalnet_analysis'
  | 'xgboost_extraction'
  | 'majority_voting'
  | 'complete';

export type LungProcessingStep =
  | 'saktmf_preprocessing'
  | 'qvrt_segmentation'
  | 'pqcnnet_extraction'
  | 'mwa_optimization'
  | 'classification'
  | 'complete';

