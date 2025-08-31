import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import MovieExplorer from './movieExplorer.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MovieExplorer />
  </StrictMode>,
)
