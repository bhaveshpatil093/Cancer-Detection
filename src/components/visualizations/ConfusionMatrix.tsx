import { SkinCancerClass } from '../../types'

interface ConfusionMatrixProps {
  matrix: number[][]
  className?: string
}

const classLabels: string[] = ['Mel', 'NV', 'BCC', 'AKIEC', 'BKL', 'DF', 'VASC']

const ConfusionMatrix = ({ matrix, className = '' }: ConfusionMatrixProps) => {
  // Find max value for normalization
  const maxValue = Math.max(...matrix.flat())

  return (
    <div className={className}>
      <h3 className="text-lg font-semibold mb-4">Confusion Matrix</h3>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr>
              <th className="border border-gray-300 p-2 bg-gray-100 font-semibold">Predicted</th>
              {classLabels.map((label) => (
                <th key={label} className="border border-gray-300 p-2 bg-gray-100 font-semibold text-sm">
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {matrix.map((row, rowIndex) => (
              <tr key={rowIndex}>
                <td className="border border-gray-300 p-2 bg-gray-100 font-semibold text-sm">
                  {classLabels[rowIndex]}
                </td>
                {row.map((value, colIndex) => {
                  const intensity = (value / maxValue) * 100
                  const bgColor = intensity > 50 
                    ? `rgba(34, 197, 94, ${intensity / 100})` // Green for high values
                    : `rgba(239, 68, 68, ${intensity / 100})` // Red for low values
                  
                  return (
                    <td
                      key={colIndex}
                      className="border border-gray-300 p-2 text-center text-sm font-medium"
                      style={{ backgroundColor: bgColor }}
                    >
                      {value}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-sm text-gray-600 mt-4">
        Rows represent actual classes, columns represent predicted classes.
      </p>
    </div>
  )
}

export default ConfusionMatrix

