import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Share2, Download } from 'lucide-react'
import Button from '../components/ui/Button'
import AIPreviewFrame from '../components/preview/AIPreviewFrame'
import { useApp } from '../context/AppContext'

export default function Preview() {
  const { id } = useParams()
  const { getIdea } = useApp()
  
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

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link to={`/idea/${idea.ideaId}`}>
            <Button variant="secondary" size="sm">
              <ArrowLeft className="w-4 h-4 mr-1" />
              Back to Idea
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-text-primary">
              Preview: {idea.title}
            </h1>
            <p className="text-text-secondary mt-1">
              AI-generated interactive preview
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <Button variant="secondary" size="sm">
            <Share2 className="w-4 h-4 mr-1" />
            Share Preview
          </Button>
          <Button variant="secondary" size="sm">
            <Download className="w-4 h-4 mr-1" />
            Export Code
          </Button>
        </div>
      </div>

      {/* Preview Frame */}
      <AIPreviewFrame idea={idea} />

      {/* Features Preview */}
      {idea.features && idea.features.length > 0 && (
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold text-text-primary">
            Feature Previews
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {idea.features
              .sort((a, b) => (b.votes.up - b.votes.down) - (a.votes.up - a.votes.down))
              .slice(0, 4)
              .map((feature) => (
                <div key={feature.featureId}>
                  <h3 className="text-lg font-medium text-text-primary mb-3">
                    Feature: {feature.description}
                  </h3>
                  <AIPreviewFrame idea={idea} feature={feature} />
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  )
}