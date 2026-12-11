import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './styles.css'

if ('scrollRestoration' in history) history.scrollRestoration = 'manual'

const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

const root = document.getElementById('root')!
if (root.dataset.static === 'true') {
  root.replaceChildren()
  createRoot(root).render(app)
} else if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
