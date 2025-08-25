import React from 'react'

export default function InputField({ 
  label,
  type = 'text',
  variant = 'default',
  error,
  className = '',
  ...props 
}) {
  const baseClasses = 'w-full px-4 py-2 bg-bg border rounded-md text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors'
  
  const errorClasses = error 
    ? 'border-red-500 focus:ring-red-500' 
    : 'border-surface hover:border-surface/80'
  
  const Component = variant === 'textarea' ? 'textarea' : 'input'

  return (
    <div className="space-y-1">
      {label && (
        <label className="block text-sm font-medium text-text-primary">
          {label}
        </label>
      )}
      
      <Component
        type={variant === 'textarea' ? undefined : type}
        className={`${baseClasses} ${errorClasses} ${className}`}
        {...props}
      />
      
      {error && (
        <p className="text-sm text-red-400">{error}</p>
      )}
    </div>
  )
}