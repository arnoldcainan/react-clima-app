import { useState, useEffect } from 'react' 
import { useAuth } from '../AuthContext' 
import Weather from '../components/Weather' // 1. Importa o nosso novo componente

// Componente do Botão de Tema (copiado de antes)
function ThemeToggle() {
  const [isDarkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [isDarkMode]);

  return (
    <button 
      className="theme-toggle"
      onClick={() => setDarkMode(!isDarkMode)}
    >
      {isDarkMode ? '🌙' : '☀️'}
    </button>
  );
}

function DashboardPage() {
  const { session, signOut } = useAuth() 

  return (
    <>
      <ThemeToggle />

      <div className="dashboard-container">
        <div className="dashboard-header">
          <p>
            Usuário: <strong>{session.user.email}</strong>
          </p>
          <button className="btn btn-logout" onClick={signOut}>
            Sair
          </button>
        </div>

        {/* 2. SUBSTITUÍMOS a área de tarefas pelo componente de Clima! */}
        <Weather />
        
      </div>
    </>
  )
}

export default DashboardPage