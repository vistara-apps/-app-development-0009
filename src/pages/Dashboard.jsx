import React, { useState } from 'react'
import { Plus, TrendingUp, Users, Lightbulb } from 'lucide-react'
import { motion } from 'framer-motion'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import IdeaCard from '../components/ideas/IdeaCard'
import CreateIdeaForm from '../components/ideas/CreateIdeaForm'
import { useApp } from '../context/AppContext'

export default function Dashboard() {
  const { ideas, user } = useApp()
  const [showCreateForm, setShowCreateForm] = useState(false)

  // Calculate stats
  const totalVotes = ideas.reduce((sum, idea) => sum + idea.votes.up + idea.votes.down, 0)
  const totalFeatures = ideas.reduce((sum, idea) => sum + (idea.features?.length || 0), 0)
  const avgScore = ideas.length > 0 
    ? ideas.reduce((sum, idea) => sum + (idea.votes.up - idea.votes.down), 0) / ideas.length 
    : 0

  const sortedIdeas = [...ideas].sort((a, b) => {
    const scoreA = a.votes.up - a.votes.down
    const scoreB = b.votes.up - b.votes.down
    return scoreB - scoreA
  })

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary mb-2">
            Welcome back, {user.username}! 👋
          </h1>
          <p className="text-text-secondary">
            Transform your ideas into interactive previews and get instant validation.
          </p>
        </div>
        
        <Button 
          onClick={() => setShowCreateForm(true)}
          className="shrink-0"
        >
          <Plus className="w-4 h-4 mr-2" />
          New Idea
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card>
            <div className="flex items-center">
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mr-4">
                <Lightbulb className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-text-secondary">Total Ideas</p>
                <p className="text-2xl font-bold text-text-primary">{ideas.length}</p>
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card>
            <div className="flex items-center">
              <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mr-4">
                <Users className="w-6 h-6 text-accent" />
              </div>
              <div>
                <p className="text-sm text-text-secondary">Total Votes</p>
                <p className="text-2xl font-bold text-text-primary">{totalVotes}</p>
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card>
            <div className="flex items-center">
              <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center mr-4">
                <TrendingUp className="w-6 h-6 text-green-400" />
              </div>
              <div>
                <p className="text-sm text-text-secondary">Avg. Score</p>
                <p className="text-2xl font-bold text-text-primary">
                  {avgScore > 0 ? '+' : ''}{avgScore.toFixed(1)}
                </p>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Create Idea Form */}
      {showCreateForm && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
        >
          <CreateIdeaForm onClose={() => setShowCreateForm(false)} />
        </motion.div>
      )}

      {/* Ideas List */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-text-primary">
            Your Ideas
          </h2>
          <p className="text-sm text-text-secondary">
            Sorted by popularity ({sortedIdeas.length} total)
          </p>
        </div>

        {sortedIdeas.length === 0 ? (
          <Card>
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-surface rounded-full flex items-center justify-center mx-auto mb-4">
                <Lightbulb className="w-8 h-8 text-text-secondary" />
              </div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">
                No ideas yet
              </h3>
              <p className="text-text-secondary mb-6">
                Create your first idea to get started with validation and AI previews.
              </p>
              <Button onClick={() => setShowCreateForm(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Create Your First Idea
              </Button>
            </div>
          </Card>
        ) : (
          <div className="space-y-4">
            {sortedIdeas.map((idea, index) => (
              <motion.div
                key={idea.ideaId}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <IdeaCard idea={idea} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}