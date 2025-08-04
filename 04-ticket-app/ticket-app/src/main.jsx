import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { TicketApp } from './TicketApp'

import './index.css'

createRoot(document.getElementById('root')).render(
  // <StrictMode>
    <TicketApp />
  // </StrictMode>,
)
