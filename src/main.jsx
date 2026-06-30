import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import FourthOfJulyLanding from './components/FourthOfJulyLanding.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <FourthOfJulyLanding />
  </StrictMode>,
)
