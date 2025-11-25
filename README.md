# Cancer Detection System

A comprehensive, professional medical imaging web application that integrates two PhD research projects: **Skin Cancer Detection** and **Lung Cancer Detection**. This is a full-stack application with a modern, clinical-grade interface built for research and demonstration purposes.

## 🎯 Features

### Skin Cancer Detection
- **Model**: Hybrid CNN+FractalNet+XGBoost ensemble
- **Dataset**: HAM10000 (10,015 dermatoscopic images)
- **Classes**: 7 types (Melanoma, Nevi, BCC, AKIEC, BKL, DF, Vascular)
- **Accuracy**: 98.69%
- **Features**:
  - Drag-and-drop image upload
  - Real-time processing visualization
  - Detailed probability charts
  - Confusion matrix visualization
  - PDF report generation
  - Model voting breakdown

### Lung Cancer Detection
- **Model**: PQCNNet-MWA pipeline
- **Datasets**: IQ-OTH/NCCD (1,190 images) and LIDC-IDRI (1,018 images)
- **Classes**: 3 types (Normal, Benign, Malignant)
- **Accuracy**: 99.9% (IQ-OTH/NCCD), 99.8% (LIDC-IDRI)
- **Features**:
  - DICOM, JPG, PNG support
  - Multi-step processing visualization
  - Attention map visualization
  - Segmentation overlay
  - PDF report generation

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd Cancer
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to `http://localhost:5173` (or the port shown in terminal)

### Build for Production

```bash
npm run build
```

The production build will be in the `dist` directory.

```bash
npm run preview
```

## 📁 Project Structure

```
cancer-detection-app/
├── public/
│   ├── sample-images/      # Sample images for demonstration
│   │   ├── skin/
│   │   └── lung/
│   └── diagrams/           # Architecture diagrams
├── src/
│   ├── components/
│   │   ├── common/         # Reusable components (Header, Footer, Button, Card)
│   │   ├── skin-cancer/    # Skin cancer specific components
│   │   ├── lung-cancer/    # Lung cancer specific components
│   │   └── visualizations/ # Charts, confusion matrix, attention maps
│   ├── pages/              # Main page components
│   ├── services/           # Mock API services
│   ├── utils/              # Utility functions (validation, report generation)
│   ├── types/              # TypeScript type definitions
│   ├── App.tsx             # Main app component with routing
│   └── main.tsx            # Entry point
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
└── README.md
```

## 🛠️ Technology Stack

- **Frontend Framework**: React 18+ with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **Icons**: Lucide React
- **Charts**: Recharts
- **PDF Generation**: jsPDF + html2canvas

## 📊 Performance Metrics

### Skin Cancer Model (HAM10000)
- Accuracy: 98.69%
- Precision: 98.74%
- Recall: 98.69%
- F1-Score: 98.68%
- Specificity: 16.49%

### Lung Cancer Model (IQ-OTH/NCCD)
- Accuracy: 99.9%
- Precision: 99.8%
- Recall: 99.6%
- F1-Score: 99.7%
- Specificity: 99.5%

### Lung Cancer Model (LIDC-IDRI)
- Accuracy: 99.8%
- Precision: 99.7%
- Recall: 99.5%
- F1-Score: 99.6%
- Specificity: 99.4%

## ⚠️ Important Disclaimer

**This system is for research and demonstration purposes only.**

- **NOT** intended for clinical diagnosis
- **NOT** FDA approved or cleared for medical use
- **NOT** a replacement for professional medical advice

Always consult qualified healthcare professionals for medical decisions. See the [Disclaimer Page](/disclaimer) for complete information.

## 🔒 Privacy & Data Handling

- All image processing is performed locally in the browser
- No images or data are transmitted to external servers
- No personal information is collected or stored
- This is a demonstration system with mock/simulated predictions

## 📚 Research Citations

### Skin Cancer Detection
- **Dataset**: HAM10000
  - Tschandl, P., et al. (2018). The HAM10000 dataset, a large collection of multi-source dermatoscopic images of common pigmented skin lesions. *Scientific Data*, 5(1), 1-9.

### Lung Cancer Detection
- **Dataset**: IQ-OTH/NCCD
  - Iraq-Oncology Teaching Hospital/National Center for Cancer Diseases
  
- **Dataset**: LIDC-IDRI
  - Armato III, S. G., et al. (2011). The Lung Image Database Consortium (LIDC) and Image Database Resource Initiative (IDRI): a completed reference database of lung nodules on CT scans. *Medical Physics*, 38(2), 915-931.

## 🎨 Design System

### Color Palette
- Primary: Medical Blue (#0066CC)
- Secondary: Teal (#00A896)
- Success: Green (#10B981)
- Warning: Amber (#F59E0B)
- Error: Red (#EF4444)

### Typography
- Headings: Inter / Poppins
- Body: System fonts
- Code: Fira Code / JetBrains Mono

## 🧪 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Code Structure

- **Components**: Modular, reusable React components
- **Pages**: Route-level page components
- **Services**: Mock API services with realistic delays
- **Utils**: Helper functions for validation, formatting, PDF generation
- **Types**: Comprehensive TypeScript type definitions

## 🤝 Contributing

This is a research demonstration project.

## 📄 License

This project is for research and educational purposes. Please refer to the research papers for citation and usage guidelines.

## 🙏 Acknowledgments

- HAM10000 dataset contributors
- IQ-OTH/NCCD and LIDC-IDRI dataset providers
- Open-source community for excellent tools and libraries

---

**Remember**: This is a demonstration system. Always consult healthcare professionals for medical advice.

