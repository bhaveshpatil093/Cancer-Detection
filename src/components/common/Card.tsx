import { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  hover?: boolean
}

const Card = ({ children, className = '', hover = true }: CardProps) => {
  return (
    <div
      className={`bg-white rounded-xl shadow-lg p-6 transition-shadow duration-200 ${
        hover ? 'hover:shadow-xl' : ''
      } ${className}`}
    >
      {children}
    </div>
  )
}

export default Card

