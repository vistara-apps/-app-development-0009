import React, { createContext, useContext, useReducer, useEffect } from 'react'

const AppContext = createContext()

const initialState = {
  user: { 
    userId: 'user-1', 
    username: 'demo-user', 
    email: 'demo@ideaforge.com' 
  },
  ideas: [
    {
      ideaId: 'idea-1',
      userId: 'user-1',
      title: 'AI-Powered Recipe Planner',
      description: 'An app that generates weekly meal plans based on dietary preferences, budget, and available ingredients.',
      createdAt: new Date('2024-01-15').toISOString(),
      updatedAt: new Date('2024-01-15').toISOString(),
      votes: { up: 24, down: 3 },
      features: [
        {
          featureId: 'feature-1',
          ideaId: 'idea-1',
          description: 'Grocery list auto-generation',
          votes: { up: 18, down: 2 },
          createdAt: new Date('2024-01-16').toISOString()
        },
        {
          featureId: 'feature-2',
          ideaId: 'idea-1',
          description: 'Nutrition tracking integration',
          votes: { up: 15, down: 1 },
          createdAt: new Date('2024-01-16').toISOString()
        }
      ]
    },
    {
      ideaId: 'idea-2',
      userId: 'user-1',
      title: 'Smart Habit Tracker',
      description: 'A habit tracking app with AI insights and personalized coaching to help users build better routines.',
      createdAt: new Date('2024-01-14').toISOString(),
      updatedAt: new Date('2024-01-14').toISOString(),
      votes: { up: 19, down: 5 },
      features: [
        {
          featureId: 'feature-3',
          ideaId: 'idea-2',
          description: 'Streak visualization with rewards',
          votes: { up: 12, down: 1 },
          createdAt: new Date('2024-01-15').toISOString()
        }
      ]
    }
  ],
  userVotes: {},
  generatedPreviews: {}
}

function appReducer(state, action) {
  switch (action.type) {
    case 'ADD_IDEA':
      return {
        ...state,
        ideas: [...state.ideas, action.payload]
      }
    
    case 'ADD_FEATURE':
      return {
        ...state,
        ideas: state.ideas.map(idea =>
          idea.ideaId === action.payload.ideaId
            ? { ...idea, features: [...(idea.features || []), action.payload] }
            : idea
        )
      }
    
    case 'VOTE_IDEA':
      const { ideaId, voteType } = action.payload
      const voteKey = `idea-${ideaId}`
      const currentVote = state.userVotes[voteKey]
      
      return {
        ...state,
        userVotes: {
          ...state.userVotes,
          [voteKey]: currentVote === voteType ? null : voteType
        },
        ideas: state.ideas.map(idea => {
          if (idea.ideaId === ideaId) {
            let newVotes = { ...idea.votes }
            
            // Remove previous vote
            if (currentVote === 'up') newVotes.up--
            if (currentVote === 'down') newVotes.down--
            
            // Add new vote if different
            if (currentVote !== voteType) {
              if (voteType === 'up') newVotes.up++
              if (voteType === 'down') newVotes.down++
            }
            
            return { ...idea, votes: newVotes }
          }
          return idea
        })
      }
    
    case 'VOTE_FEATURE':
      const { featureId, voteType: fVoteType } = action.payload
      const fVoteKey = `feature-${featureId}`
      const currentFVote = state.userVotes[fVoteKey]
      
      return {
        ...state,
        userVotes: {
          ...state.userVotes,
          [fVoteKey]: currentFVote === fVoteType ? null : fVoteType
        },
        ideas: state.ideas.map(idea => ({
          ...idea,
          features: (idea.features || []).map(feature => {
            if (feature.featureId === featureId) {
              let newVotes = { ...feature.votes }
              
              // Remove previous vote
              if (currentFVote === 'up') newVotes.up--
              if (currentFVote === 'down') newVotes.down--
              
              // Add new vote if different
              if (currentFVote !== fVoteType) {
                if (fVoteType === 'up') newVotes.up++
                if (fVoteType === 'down') newVotes.down++
              }
              
              return { ...feature, votes: newVotes }
            }
            return feature
          })
        }))
      }
    
    case 'SET_PREVIEW':
      return {
        ...state,
        generatedPreviews: {
          ...state.generatedPreviews,
          [action.payload.id]: action.payload.preview
        }
      }
    
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  // Load data from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem('ideaforge-data')
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData)
        // Could dispatch an action to load saved data
      } catch (e) {
        console.error('Failed to load saved data:', e)
      }
    }
  }, [])

  // Save data to localStorage when state changes
  useEffect(() => {
    localStorage.setItem('ideaforge-data', JSON.stringify(state))
  }, [state])

  const value = {
    ...state,
    dispatch,
    
    // Helper functions
    addIdea: (ideaData) => {
      const newIdea = {
        ideaId: `idea-${Date.now()}`,
        userId: state.user.userId,
        ...ideaData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        votes: { up: 0, down: 0 },
        features: []
      }
      dispatch({ type: 'ADD_IDEA', payload: newIdea })
      return newIdea
    },
    
    addFeature: (ideaId, description) => {
      const newFeature = {
        featureId: `feature-${Date.now()}`,
        ideaId,
        description,
        votes: { up: 0, down: 0 },
        createdAt: new Date().toISOString()
      }
      dispatch({ type: 'ADD_FEATURE', payload: newFeature })
      return newFeature
    },
    
    voteOnIdea: (ideaId, voteType) => {
      dispatch({ type: 'VOTE_IDEA', payload: { ideaId, voteType } })
    },
    
    voteOnFeature: (featureId, voteType) => {
      dispatch({ type: 'VOTE_FEATURE', payload: { featureId, voteType } })
    },
    
    getIdea: (ideaId) => {
      return state.ideas.find(idea => idea.ideaId === ideaId)
    },
    
    setPreview: (id, preview) => {
      dispatch({ type: 'SET_PREVIEW', payload: { id, preview } })
    }
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}