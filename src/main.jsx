import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import SongDetail from './SongDetail.jsx'
import Mozzik from './Mozzik.jsx'
import Pint1 from './Pint1.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
