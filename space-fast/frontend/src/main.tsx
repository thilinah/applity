import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { loadSignedInUser } from './store/authStore'

// Protected routes redirect a signed-out visitor at once, so know who is signed in first.
loadSignedInUser().finally(() => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
})
