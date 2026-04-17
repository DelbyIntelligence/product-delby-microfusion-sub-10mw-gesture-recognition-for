import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Layout from './components/Layout'
import ErrorBoundary from './components/ErrorBoundary'
import Landing from './pages/Landing'
import Dashboard from './pages/Dashboard'
import TrainingMonitor from './pages/TrainingMonitor'
import InferencePlayground from './pages/InferencePlayground'
import Documentation from './pages/Documentation'

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode')
    return saved !== null ? JSON.parse(saved) : true
  })

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode))
  }, [darkMode])

  return (
    <ErrorBoundary>
      <Router basename="/data/projects/product-10417">
        <div className={darkMode ? 'dark' : ''}>
          <Layout darkMode={darkMode} setDarkMode={setDarkMode}>
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/training" element={<TrainingMonitor />} />
              <Route path="/inference" element={<InferencePlayground />} />
              <Route path="/docs" element={<Documentation />} />
            </Routes>
          </Layout>
        </div>
      </Router>
    </ErrorBoundary>
  )
}

export default App
