import React, { useState } from 'react'
import { Plus } from 'lucide-react'
import Button from '../ui/Button'
import InputField from '../ui/InputField'
import { useApp } from '../../context/AppContext'

export default function CreateFeatureForm({ ideaId, onSuccess }) {
  const { addFeature } = useApp()
  const [description, setDescription] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!description.trim()) return
    
    setIsSubmitting(true)
    
    try {
      await addFeature(ideaId, description.trim())
      setDescription('')
      onSuccess?.()
    } catch (error) {
      console.error('Error adding feature:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <InputField
        label="Feature Request"
        placeholder="Describe a feature you'd like to see in this idea..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        disabled={isSubmitting}
      />
      
      <Button
        type="submit"
        disabled={!description.trim()}
        loading={isSubmitting}
        size="sm"
      >
        <Plus className="w-4 h-4 mr-1" />
        Add Feature Request
      </Button>
    </form>
  )
}