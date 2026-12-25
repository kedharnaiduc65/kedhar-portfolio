import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'framer-motion'
import { PortfolioProvider } from './context/PortfolioContext'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PortfolioProvider>
      <MotionConfig reducedMotion="user">
        <App />
      </MotionConfig>
    </PortfolioProvider>
  </StrictMode>,
)
