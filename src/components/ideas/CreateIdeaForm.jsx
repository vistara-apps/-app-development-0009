import React, { useState } from 'react'
import { Plus, X } from 'lucide-react'
import Card from '../ui/Card'
import Button from '../ui/Button'
import InputField from '../ui/InputField'
import { useApp } from '../../context/AppContext'

export default function CreateIdeaForm({ onClose }) {
  const { addIdea } = useApp()
  const [formData, setFormData] = useState({
    title: '',
    description: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!formData.title.trim() || !formData.description.trim()) {
      return
    }
    
    setIsSubmitting(true)
    
    try {
      await addIdea(formData)
      setFormData({ title: '', description: '' })
      onClose?.()
    } catch (error) {
      console.error('Error creating idea:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (field) => (e) => {
    setFormData(prev => ({
      ...prev,
      [field]: e.target.value
    }))
  }

  return (
    <Card>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-text-primary">Create New Idea</h3>
        {onClose && (
          <Button
            variant="secondary"
            size="sm"
            onClick={onClose}
            className="p-2"
          >
            <X className="w-4 h-4" />
          </Button>
        )}
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <InputField
          label="Idea Title"
          placeholder="Enter a catchy title for your idea..."
          value={formData.title}
          onChange={handleChange('title')}
          disabled={isSubmitting}
        />
        
        <InputField
          label="Description"
          variant="textarea"
          placeholder="Describe your idea in detail. What problem does it solve? Who is it for?"
          value={formData.description}
          onChange={handleChange('description')}
          disabled={isSubmitting}
          rows={4}
        />
        
        <div className="flex items-center space-x-3">
          <Button
            type="submit"
            disabled={!formData.title.trim() || !formData.description.trim()}
            loading={isSubmitting}
          >
            <Plus className="w-4 h-4 mr-1" />
            Create Idea
          </Button>
          
          {onClose && (
            <Button
              type="button"
              variant="secondary"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
          )}
        </div>
      </form>
    </Card>
  )
}