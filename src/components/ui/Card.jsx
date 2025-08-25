import React from 'react'
import { motion } from 'framer-motion'

export default function Card({ 
  children, 
  variant = 'default',
  className = '',
  ...props 
}) {
  const baseClasses = 'bg-surface rounded-lg shadow-card border border-surface/50'
  
  const variants = {
    default: 'p-6',
    interactive: 'p-6 hover:bg-surface/80 cursor-pointer transition-colors'
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className={`${baseClasses} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  )
}