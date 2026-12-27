import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/anek-latin/wdth.css'
import './index.css'
import App from './App.jsx'

const root = document.getElementById('root')
const app = <StrictMode><App /></StrictMode>

// The built page already holds its content (scripts/prerender.js); in development it starts empty
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
