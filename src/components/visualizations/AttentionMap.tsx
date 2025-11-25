interface AttentionMapProps {
  originalImage: string
  attentionMap: string
  className?: string
}

const AttentionMap = ({ originalImage, attentionMap, className = '' }: AttentionMapProps) => {
  return (
    <div className={className}>
      <h3 className="text-lg font-semibold mb-4">Attention Map Visualization</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-2">Original CT Scan</h4>
          <div className="border-2 border-gray-300 rounded-lg overflow-hidden">
            <img
              src={originalImage}
              alt="Original CT scan"
              className="w-full h-auto"
            />
          </div>
        </div>
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-2">Attention Map</h4>
          <div className="border-2 border-gray-300 rounded-lg overflow-hidden">
            <img
              src={attentionMap}
              alt="Attention map"
              className="w-full h-auto"
            />
          </div>
        </div>
      </div>
      <p className="text-sm text-gray-600 mt-4">
        The attention map highlights regions of interest identified by the Pyramid Attention module.
        Warmer colors indicate higher attention weights.
      </p>
    </div>
  )
}

export default AttentionMap

