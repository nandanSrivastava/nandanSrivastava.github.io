import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'

// Used at build time only, by scripts/prerender.js
export const render = () => renderToString(<StrictMode><App /></StrictMode>)
