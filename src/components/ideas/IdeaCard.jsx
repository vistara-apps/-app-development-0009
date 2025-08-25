import React from 'react'
import { Link } from 'react-router-dom'
import { Eye, MessageSquare, Sparkles } from 'lucide-react'
import Card from '../ui/Card'
import Button from '../ui/Button'
import { VotingPanel } from '../ui/VotingButton'
import { useApp } from '../../context/AppContext'

export default function IdeaCard({ idea }) {
  const { userVotes, voteOnIdea } = useApp()
  const userVote = userVotes[`idea-${idea.ideaId}`]
  const featureCount = idea.features?.length || 0

  const handleVote = (voteType) => {
    voteOnIdea(idea.ideaId, voteType)
  }

  return (
    <Card variant="default" className="group">
      <div className="flex gap-4">
        {/* Voting Panel */}
        <VotingPanel
          votes={idea.votes}
          userVote={userVote}
          onVote={handleVote}
          orientation="vertical"
          size="md"
        />
        
        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <h3 className="text-xl font-semibold text-text-primary mb-2 group-hover:text-accent transition-colors">
                {idea.title}
              </h3>
              <p className="text-text-secondary leading-relaxed line-clamp-3">
                {idea.description}
              </p>
            </div>
          </div>
          
          {/* Metadata */}
          <div className="flex items-center justify-between text-sm text-text-secondary mb-4">
            <div className="flex items-center space-x-4">
              <span className="flex items-center space-x-1">
                <MessageSquare className="w-4 h-4" />
                <span>{featureCount} features</span>
              </span>
              <span>
                {new Date(idea.createdAt).toLocaleDateString()}
              </span>
            </div>
          </div>
          
          {/* Actions */}
          <div className="flex items-center space-x-3">
            <Link to={`/idea/${idea.ideaId}`}>
              <Button variant="secondary" size="sm">
                <Eye className="w-4 h-4 mr-1" />
                View Details
              </Button>
            </Link>
            
            <Link to={`/preview/${idea.ideaId}`}>
              <Button variant="accent" size="sm">
                <Sparkles className="w-4 h-4 mr-1" />
                Generate Preview
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </Card>
  )
}