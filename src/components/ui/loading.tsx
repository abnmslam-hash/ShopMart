import React from 'react'
import { Loader } from 'lucide-react'

interface LoadingProps {
  size?: 'small' | 'medium' | 'large'
  text?: string
  fullScreen?: boolean
}

export default function Loading({ size = 'medium', text = 'Loading...', fullScreen = false }: LoadingProps) {
  const sizeClasses = {
    small: 'w-4 h-4',
    medium: 'w-8 h-8',
    large: 'w-12 h-12'
  }

  const containerClasses = fullScreen 
    ? 'min-h-screen bg-gray-50 flex items-center justify-center'
    : 'flex items-center justify-center'

  return (
    <div className={containerClasses}>
      <div className='text-center'>
        <Loader className={`animate-spin mx-auto mb-4 ${sizeClasses[size]}`} />
        {text && <p className='text-gray-600 text-lg'>{text}</p>}
      </div>
    </div>
  )
}
