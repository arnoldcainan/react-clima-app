import { Routes, Route } from 'react-router-dom'
import { useAuth } from './AuthContext' 

import LoginPage from './pages/LoginPage'
import DashboardPage from './pages/DashboardPage'
import ProtectedRoute from './components/ProtectedRoute'

// Importe o CSS
import './App.css' 

function App() {
  const { session } = useAuth()

  return (
    // A classe .container é o nosso layout principal
    <div className="container">
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />
      </Routes>
    </div>
  )
}

export default App