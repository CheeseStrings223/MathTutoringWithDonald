import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import MathTutoringSite from "./MathTutoringSite"

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MathTutoringSite />
  </StrictMode>,
)