import React, { useState, useEffect } from 'react'
import { Sparkles, RefreshCw, ExternalLink } from 'lucide-react'
import Card from '../ui/Card'
import Button from '../ui/Button'
import { generateUIPreview } from '../../services/aiService'

export default function AIPreviewFrame({ idea, feature = null }) {
  const [preview, setPreview] = useState(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [error, setError] = useState(null)

  const generatePreview = async () => {
    setIsGenerating(true)
    setError(null)
    
    try {
      const context = feature 
        ? `Feature: ${feature.description} for the idea "${idea.title}"`
        : `Idea: ${idea.title} - ${idea.description}`
      
      const generatedPreview = await generateUIPreview(context)
      setPreview(generatedPreview)
    } catch (err) {
      setError(err.message)
    } finally {
      setIsGenerating(false)
    }
  }

  useEffect(() => {
    generatePreview()
  }, [idea.ideaId, feature?.featureId])

  if (error) {
    return (
      <Card>
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Sparkles className="w-8 h-8 text-red-400" />
          </div>
          <h3 className="text-lg font-semibold text-text-primary mb-2">
            Preview Generation Failed
          </h3>
          <p className="text-text-secondary mb-4">{error}</p>
          <Button onClick={generatePreview} variant="secondary">
            <RefreshCw className="w-4 h-4 mr-2" />
            Try Again
          </Button>
        </div>
      </Card>
    )
  }

  if (isGenerating) {
    return (
      <Card>
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Sparkles className="w-8 h-8 text-accent animate-pulse" />
          </div>
          <h3 className="text-lg font-semibold text-text-primary mb-2">
            Generating AI Preview...
          </h3>
          <p className="text-text-secondary">
            Our AI is creating an interactive preview of your idea
          </p>
          <div className="mt-4 flex justify-center">
            <div className="w-32 h-2 bg-surface rounded-full overflow-hidden">
              <div className="h-full bg-accent rounded-full animate-pulse" style={{ width: '60%' }} />
            </div>
          </div>
        </div>
      </Card>
    )
  }

  if (!preview) {
    return (
      <Card>
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-surface rounded-full flex items-center justify-center mx-auto mb-4">
            <Sparkles className="w-8 h-8 text-text-secondary" />
          </div>
          <h3 className="text-lg font-semibold text-text-primary mb-2">
            No Preview Available
          </h3>
          <p className="text-text-secondary mb-4">
            Click below to generate an AI-powered preview
          </p>
          <Button onClick={generatePreview}>
            <Sparkles className="w-4 h-4 mr-2" />
            Generate Preview
          </Button>
        </div>
      </Card>
    )
  }

  return (
    <Card>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-accent" />
            <h3 className="text-lg font-semibold text-text-primary">
              AI Generated Preview
            </h3>
          </div>
          <div className="flex items-center space-x-2">
            <Button 
              onClick={generatePreview} 
              variant="secondary" 
              size="sm"
              disabled={isGenerating}
            >
              <RefreshCw className="w-4 h-4 mr-1" />
              Regenerate
            </Button>
          </div>
        </div>
        
        {/* Preview Frame */}
        <div className="relative">
          <div className="bg-white rounded-lg border-2 border-surface p-4 min-h-[400px]">
            <div dangerouslySetInnerHTML={{ __html: preview }} />
          </div>
          
          {/* Overlay indicators */}
          <div className="absolute top-2 right-2 bg-accent/90 text-bg px-2 py-1 rounded text-xs font-medium">
            AI Generated
          </div>
        </div>
        
        <div className="flex items-center justify-between text-sm text-text-secondary">
          <p>This is a basic AI-generated preview. Actual implementation may vary.</p>
          <Button variant="secondary" size="sm">
            <ExternalLink className="w-4 h-4 mr-1" />
            Open in New Tab
          </Button>
        </div>
      </div>
    </Card>
  )
}