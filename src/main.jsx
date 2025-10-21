import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css' 

// Importe o AuthProvider e o BrowserRouter
import { AuthProvider } from './AuthContext'
import { BrowserRouter } from 'react-router-dom'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* Envolva o <App /> com os provedores */}
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
)