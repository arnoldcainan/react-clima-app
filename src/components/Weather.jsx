import { useState } from 'react'

// Pega a chave da API que guardamos no .env.local
const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY


function Weather() {
  const [city, setCity] = useState('')
  const [weather, setWeather] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!city) return

    setLoading(true)
    setWeather(null)
    setError(null)

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=pt_br`
      )
      
      if (!response.ok) {
        throw new Error('Cidade não encontrada. Verifique o nome e tente novamente.')
      }
      
      const data = await response.json()
      setWeather(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="weather-container">
      <form className="weather-form" onSubmit={handleSubmit}>
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Digite o nome de uma cidade"
        />
        <button type="submit" className="btn btn-primary">
          Buscar
        </button>
      </form>

      {/* Mostra o "Carregando..." */}
      {loading && <p className="weather-loading">Buscando...</p>}
      
      {/* Mostra a mensagem de erro */}
      {error && <p className="auth-error">{error}</p>}

      {/* Mostra o Card do Clima (só se 'weather' tiver dados) */}
      {weather && (
        <div className="weather-card">
          <h2>{weather.name}, {weather.sys.country}</h2>
          <div className="weather-main">
            <img
              src={`http://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
              alt={weather.weather[0].description}
            />
            <span className="weather-temp">{Math.round(weather.main.temp)}°C</span>
          </div>
          <p className="weather-desc">{weather.weather[0].description}</p>
          <div className="weather-details">
            <p>Sensação: {Math.round(weather.main.feels_like)}°C</p>
            <p>Umidade: {weather.main.humidity}%</p>
            <p>Vento: {weather.wind.speed} km/h</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default Weather