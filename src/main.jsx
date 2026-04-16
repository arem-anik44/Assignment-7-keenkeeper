import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <h2 className='text-red text-6xl text-center'>All set ready to go</h2>
  </StrictMode>,
)
