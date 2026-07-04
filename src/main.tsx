import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

// Always start at the top — avoids landing mid-page on reload.
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual'
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
