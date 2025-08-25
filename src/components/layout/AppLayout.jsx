import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Lightbulb, Home, User, Sparkles } from 'lucide-react'

export default function AppLayout({ children }) {
  const location = useLocation()

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface border-b border-surface shadow-card">
        <div className="max-w-6xl mx-auto px-5">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="w-8 h-8 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center">
                <Lightbulb className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-text-primary group-hover:text-accent transition-colors">
                  IdeaForge
                </h1>
                <p className="text-xs text-text-secondary -mt-1">
                  Transform ideas into previews
                </p>
              </div>
            </Link>
            
            <nav className="flex items-center space-x-6">
              <Link
                to="/"
                className={`flex items-center space-x-1 px-3 py-2 rounded-md transition-colors ${
                  location.pathname === '/' 
                    ? 'bg-primary text-white' 
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                <Home className="w-4 h-4" />
                <span className="text-sm font-medium">Dashboard</span>
              </Link>
              
              <div className="flex items-center space-x-2 px-3 py-2 bg-surface rounded-md">
                <User className="w-4 h-4 text-text-secondary" />
                <span className="text-sm text-text-primary">demo-user</span>
              </div>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-5 py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-surface border-t border-surface mt-16">
        <div className="max-w-6xl mx-auto px-5 py-6">
          <div className="flex items-center justify-between">
            <p className="text-sm text-text-secondary">
              © 2024 IdeaForge. Built for creators and builders.
            </p>
            <div className="flex items-center space-x-1 text-sm text-text-secondary">
              <Sparkles className="w-4 h-4" />
              <span>Powered by AI</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}