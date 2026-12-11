import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { StoreProvider } from './store.jsx'
import { buildId } from './pendo-build.js'
import './styles.css'

// Boot Pendo once with an anonymous visitor. StoreProvider identifies the signed-in person.
window.pendo?.initialize({ visitor: { id: '' }, buildId })

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <StoreProvider>
        <App />
      </StoreProvider>
    </BrowserRouter>
  </React.StrictMode>,
)
