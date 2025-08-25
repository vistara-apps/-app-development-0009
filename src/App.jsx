import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import AppLayout from './components/layout/AppLayout'
import Dashboard from './pages/Dashboard'
import IdeaDetail from './pages/IdeaDetail'
import Preview from './pages/Preview'

function App() {
  return (
    <AppProvider>
      <AppLayout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/idea/:id" element={<IdeaDetail />} />
          <Route path="/preview/:id" element={<Preview />} />
        </Routes>
      </AppLayout>
    </AppProvider>
  )
}

export default App