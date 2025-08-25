import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Sparkles, Plus, MessageSquare, TrendingUp } from 'lucide-react'
import { motion } from 'framer-motion'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import { VotingPanel } from '../components/ui/VotingButton'
import FeatureCard from '../components/ideas/FeatureCard'
import CreateFeatureForm from '../components/features/CreateFeatureForm'
import { useApp } from '../context/AppContext'

export default function IdeaDetail() {
  const { id } = useParams()
  const { getIdea, userVotes, voteOnIdea } = useApp()
  const [showCreateFeature, setShowCreateFeature] = useState(false)
  
  const idea = getIdea(id)
  
  if (!idea) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-semibold text-text-primary mb-4">
          Idea not found
        </h2>
        <Link to="/">
          <Button variant="secondary">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
        </Link>
      </div>
    )
  }

  const userVote = userVotes[`idea-${idea.ideaId}`]
  const features = idea.features || []
  const sortedFeatures = [...features].sort((a, b) => {
    const scoreA = a.votes.up - a.votes.down
    const scoreB = b.votes.up - b.votes.down
    return scoreB - scoreA
  })

  const handleVote = (voteType) => {
    voteOnIdea(idea.ideaId, voteType)
  }

  const handleFeatureAdded = () => {
    setShowCreateFeature(false)
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Link to="/">
          <Button variant="secondary" size="sm">
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back
          </Button>
        </Link>
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-text-primary">
            {idea.title}
          </h1>
          <p className="text-text-secondary mt-1">
            Created {new Date(idea.createdAt).toLocaleDateString()}
          </p>
        </div>
        <Link to={`/preview/${idea.ideaId}`}>
          <Button variant="accent">
            <Sparkles className="w-4 h-4 mr-2" />
            Generate Preview
          </Button>
        </Link>
      </div>

      {/* Idea Content */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-3 space-y-6">
          <Card>
            <div className="flex gap-6">
              <VotingPanel
                votes={idea.votes}
                userVote={userVote}
                onVote={handleVote}
                orientation="vertical"
                size="lg"
              />
              
              <div className="flex-1">
                <h2 className="text-xl font-semibold text-text-primary mb-4">
                  Description
                </h2>
                <p className="text-text-secondary leading-relaxed">
                  {idea.description}
                </p>
              </div>
            </div>
          </Card>

          {/* Features Section */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold text-text-primary">
                Feature Requests
              </h2>
              <Button
                onClick={() => setShowCreateFeature(true)}
                size="sm"
              >
                <Plus className="w-4 h-4 mr-1" />
                Add Feature
              </Button>
            </div>

            {showCreateFeature && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6"
              >
                <Card>
                  <h3 className="text-lg font-semibold text-text-primary mb-4">
                    Suggest a Feature
                  </h3>
                  <CreateFeatureForm
                    ideaId={idea.ideaId}
                    onSuccess={handleFeatureAdded}
                  />
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setShowCreateFeature(false)}
                    className="mt-4"
                  >
                    Cancel
                  </Button>
                </Card>
              </motion.div>
            )}

            {sortedFeatures.length === 0 ? (
              <Card>
                <div className="text-center py-8">
                  <MessageSquare className="w-12 h-12 text-text-secondary mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-text-primary mb-2">
                    No feature requests yet
                  </h3>
                  <p className="text-text-secondary mb-4">
                    Be the first to suggest a feature for this idea.
                  </p>
                  <Button onClick={() => setShowCreateFeature(true)}>
                    <Plus className="w-4 h-4 mr-2" />
                    Add First Feature
                  </Button>
                </div>
              </Card>
            ) : (
              <div className="space-y-4">
                {sortedFeatures.map((feature, index) => (
                  <motion.div
                    key={feature.featureId}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <FeatureCard feature={feature} />
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Stats */}
          <Card>
            <h3 className="text-lg font-semibold text-text-primary mb-4">
              Idea Stats
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-text-secondary">Net Score</span>
                <span className={`font-semibold ${
                  idea.votes.up - idea.votes.down > 0 ? 'text-green-400' : 
                  idea.votes.up - idea.votes.down < 0 ? 'text-red-400' : 'text-text-secondary'
                }`}>
                  {idea.votes.up - idea.votes.down > 0 ? '+' : ''}
                  {idea.votes.up - idea.votes.down}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-text-secondary">Total Votes</span>
                <span className="font-semibold text-text-primary">
                  {idea.votes.up + idea.votes.down}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-text-secondary">Features</span>
                <span className="font-semibold text-text-primary">
                  {features.length}
                </span>
              </div>
            </div>
          </Card>

          {/* Quick Actions */}
          <Card>
            <h3 className="text-lg font-semibold text-text-primary mb-4">
              Quick Actions
            </h3>
            <div className="space-y-3">
              <Link to={`/preview/${idea.ideaId}`} className="block">
                <Button variant="accent" className="w-full">
                  <Sparkles className="w-4 h-4 mr-2" />
                  AI Preview
                </Button>
              </Link>
              <Button variant="secondary" className="w-full">
                <TrendingUp className="w-4 h-4 mr-2" />
                View Analytics
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}