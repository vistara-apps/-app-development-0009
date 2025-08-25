import React from 'react'
import { ChevronUp, ChevronDown } from 'lucide-react'
import { motion } from 'framer-motion'

export default function VotingButton({ 
  type, 
  count, 
  isSelected, 
  onClick,
  size = 'md' 
}) {
  const isUp = type === 'up'
  const Icon = isUp ? ChevronUp : ChevronDown
  
  const sizeClasses = {
    sm: 'w-6 h-6 text-xs',
    md: 'w-8 h-8 text-sm',
    lg: 'w-10 h-10 text-base'
  }
  
  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6'
  }

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`
        ${sizeClasses[size]} rounded-md flex items-center justify-center transition-colors
        ${isSelected 
          ? isUp 
            ? 'bg-green-600 text-white' 
            : 'bg-red-600 text-white'
          : 'bg-surface border border-surface hover:bg-surface/80 text-text-secondary hover:text-text-primary'
        }
      `}
    >
      <Icon className={iconSizes[size]} />
    </motion.button>
  )
}

export function VotingPanel({ 
  votes, 
  onVote, 
  userVote, 
  orientation = 'vertical',
  size = 'md' 
}) {
  const netVotes = votes.up - votes.down
  
  const containerClasses = orientation === 'vertical' 
    ? 'flex flex-col items-center space-y-1'
    : 'flex items-center space-x-2'

  return (
    <div className={containerClasses}>
      <VotingButton
        type="up"
        isSelected={userVote === 'up'}
        onClick={() => onVote('up')}
        size={size}
      />
      
      <span className={`
        font-medium transition-colors
        ${netVotes > 0 ? 'text-green-400' : netVotes < 0 ? 'text-red-400' : 'text-text-secondary'}
        ${size === 'sm' ? 'text-xs' : size === 'lg' ? 'text-base' : 'text-sm'}
      `}>
        {netVotes > 0 ? '+' : ''}{netVotes}
      </span>
      
      <VotingButton
        type="down"
        isSelected={userVote === 'down'}
        onClick={() => onVote('down')}
        size={size}
      />
    </div>
  )
}