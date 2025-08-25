import React from 'react'
import Card from '../ui/Card'
import { VotingPanel } from '../ui/VotingButton'
import { useApp } from '../../context/AppContext'

export default function FeatureCard({ feature }) {
  const { userVotes, voteOnFeature } = useApp()
  const userVote = userVotes[`feature-${feature.featureId}`]

  const handleVote = (voteType) => {
    voteOnFeature(feature.featureId, voteType)
  }

  return (
    <Card variant="default">
      <div className="flex gap-4">
        {/* Voting Panel */}
        <VotingPanel
          votes={feature.votes}
          userVote={userVote}
          onVote={handleVote}
          orientation="vertical"
          size="sm"
        />
        
        {/* Content */}
        <div className="flex-1">
          <p className="text-text-primary leading-relaxed">
            {feature.description}
          </p>
          <p className="text-xs text-text-secondary mt-2">
            Suggested {new Date(feature.createdAt).toLocaleDateString()}
          </p>
        </div>
      </div>
    </Card>
  )
}