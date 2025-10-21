// src/components/ThemeToggle.jsx

import { useState, useEffect } from 'react'; // Importa useState e o useEffect

function ThemeToggle() {
  // Tenta ler a preferência do usuário do localStorage
  const [isDarkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  // Efeito que sincroniza o estado com o <body> e o localStorage
  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark-mode');
      localStorage.setItem('theme', 'dark'); // Salva a preferência
    } else {
      document.body.classList.remove('dark-mode');
      localStorage.setItem('theme', 'light'); // Salva a preferência
    }
  }, [isDarkMode]); // Roda sempre que isDarkMode mudar

  return (
    <button 
      className="theme-toggle"
      onClick={() => setDarkMode(!isDarkMode)}
    >
      {isDarkMode ? '🌙' : '☀️'}
    </button>
  );
}

export default ThemeToggle;