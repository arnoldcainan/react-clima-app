import { useAuth } from '../AuthContext'
import { Navigate } from 'react-router-dom'

function ProtectedRoute({ children }) {
  const { session } = useAuth() // Pega a sessão do nosso "cérebro"

  if (!session) {
    // Se NÃO tem sessão (usuário não logado), redireciona para /login
    return <Navigate to="/login" replace />
  }

  // Se tem sessão, renderiza o componente filho (no caso, o Dashboard)
  return children
}

export default ProtectedRoute