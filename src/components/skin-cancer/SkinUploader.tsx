import { useRef, useState } from 'react'
import { Upload, X, Image as ImageIcon } from 'lucide-react'
import { validateImageFile, formatFileSize } from '../../utils/validation'

interface SkinUploaderProps {
  onImageSelect: (file: File) => void
  selectedImage: File | null
  imagePreview: string | null
}

const SkinUploader = ({ onImageSelect, selectedImage, imagePreview }: SkinUploaderProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [dragActive, setDragActive] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0])
    }
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0])
    }
  }

  const handleFile = (file: File) => {
    setError(null)
    const validationError = validateImageFile(file, 10)
    if (validationError) {
      setError(validationError)
      return
    }
    onImageSelect(file)
  }

  const handleRemove = () => {
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
    onImageSelect(null as any)
    setError(null)
  }

  return (
    <div className="w-full">
      {!selectedImage ? (
        <div
          className={`border-2 border-dashed rounded-xl p-12 text-center transition-colors ${
            dragActive
              ? 'border-primary bg-primary/5'
              : 'border-gray-300 hover:border-primary/50'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">Upload Dermatoscopic Image</h3>
          <p className="text-gray-600 mb-4">
            Drag and drop your image here, or click to browse
          </p>
          <p className="text-sm text-gray-500 mb-4">
            Supported formats: JPG, PNG (Max 10MB)
          </p>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="btn-primary"
          >
            Select Image
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/jpg,image/png"
            onChange={handleFileInput}
            className="hidden"
          />
          {error && (
            <div className="mt-4 text-red-600 text-sm">{error}</div>
          )}
        </div>
      ) : (
        <div className="relative">
          <div className="border-2 border-gray-300 rounded-xl overflow-hidden">
            <img
              src={imagePreview || ''}
              alt="Preview"
              className="w-full h-auto max-h-96 object-contain bg-gray-50"
            />
          </div>
          <div className="mt-4 flex items-center justify-between bg-gray-50 p-4 rounded-lg">
            <div className="flex items-center space-x-3">
              <ImageIcon className="h-5 w-5 text-gray-600" />
              <div>
                <div className="font-medium text-gray-900">{selectedImage.name}</div>
                <div className="text-sm text-gray-600">
                  {formatFileSize(selectedImage.size)}
                </div>
              </div>
            </div>
            <button
              onClick={handleRemove}
              className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              aria-label="Remove image"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default SkinUploader

