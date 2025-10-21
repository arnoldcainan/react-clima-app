// src/pages/LoginPage.jsx

import { useState } from 'react'
import { useAuth } from '../AuthContext'
import { useNavigate } from 'react-router-dom'
import ThemeToggle from '../components/ThemeToggle' // 1. Importa o componente

const GOOGLE_ICON_URL = '/g-logo.png';


function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  
  // State para controlar a visibilidade da senha
  const [showPassword, setShowPassword] = useState(false) 

  const { signIn, signUp, signInWithPassword, session } = useAuth()
  const navigate = useNavigate()

  if (session) {
    navigate('/')
    return null;
  }

  const handleLoginEmail = async (e) => {
    e.preventDefault()
    setError(null)
    try {
      const { error } = await signInWithPassword({ email, password })
      if (error) throw error
      navigate('/')
    } catch (error) {
      setError(error.message)
    }
  }

  const handleSignUp = async (e) => {
    e.preventDefault()
    setError(null)
    try {
      const { error } = await signUp({ email, password })
      if (error) throw error
      alert('Cadastro realizado! Verifique seu e-mail para confirmar.')
    } catch (error) {
      setError(error.message)
    }
  }

  const handleLoginGoogle = async () => {
    setError(null)
    try {
      const { error } = await signIn({ provider: 'google' })
      if (error) throw error
    } catch (error) {
      setError(error.message)
    }
  }

  return (
    // 2. Adiciona o Fragmento <> para "embrulhar" os dois elementos
    <>
      <ThemeToggle /> 

      <div className="auth-container">
        <h2 className="auth-title">Clima App ☀️</h2>
        <p className="auth-subtitle">Faça login para ver a previsão do tempo.</p>

        <button className="btn btn-google" onClick={handleLoginGoogle}>
          <img src={GOOGLE_ICON_URL} alt="Google logo" />
          Entrar com Google
        </button>

        <form className="auth-form" onSubmit={handleLoginEmail}>
          <h3><span>OU</span></h3>

          {/* --- INPUT DE EMAIL --- */}
          <div className="input-group">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
            </svg>
            <input
              type="email"
              placeholder="seu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* --- INPUT DE SENHA --- */}
          <div className="input-group">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 0 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
            </svg>
            
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Sua senha"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button 
              type="button" 
              className="password-toggle-icon" 
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" width="18" height="18">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L12 12" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" width="18" height="18">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                </svg>
              )}
            </button>
          </div>

          {error && <p className="auth-error">{error}</p>}

          <div className="form-button-group">
            <button type="submit" className="btn btn-primary">
              Entrar
            </button>
            <button type="button" className="btn btn-secondary" onClick={handleSignUp}>
              Cadastrar
            </button>
          </div>
        </form>
      </div>
      
    </> // 3. Fecha o Fragmento
  )
}

export default LoginPage