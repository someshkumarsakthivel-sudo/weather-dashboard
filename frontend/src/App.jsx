import { useState, useEffect } from 'react';
import API from './api';
import './App.css';

function App() {
  // Auth state
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Weather state
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Load favorite cities whenever the user is logged in
  useEffect(() => {
    if (token) {
      fetchFavorites();
    }
  }, [token]);

  const fetchFavorites = async () => {
    try {
      const { data } = await API.get('/weather/favorites');
      setFavorites(data.favoriteCities);
    } catch (err) {
      if (err.response?.status === 401) {
        handleLogout();
      }
    }
  };

  // Sign Up or Log In
  const handleAuth = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const endpoint = isRegister ? '/auth/register' : '/auth/login';
      const payload = isRegister ? { name, email, password } : { email, password };
      const { data } = await API.post(endpoint, payload);

      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      setToken(data.token);
      setUser(data.user);
      setFavorites(data.user.favoriteCities || []);
      setName('');
      setEmail('');
      setPassword('');
    } catch (err) {
      setError(err.response?.data?.message || 'Authentication failed');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken('');
    setUser(null);
    setWeather(null);
    setFavorites([]);
    setCity('');
    setError('');
  };

  // Search weather by city name
  const searchWeather = async (cityName) => {
    const target = (cityName ?? city).trim();
    if (!target) return;

    setError('');
    setLoading(true);
    try {
      const { data } = await API.get(`/weather?city=${encodeURIComponent(target)}`);
      setWeather(data);
      setCity(data.city);
    } catch (err) {
      setWeather(null);
      setError(err.response?.data?.message || 'Could not fetch weather');
    } finally {
      setLoading(false);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    searchWeather(city);
  };

  // Save current city to favorites
  const addFavorite = async () => {
    if (!weather) return;
    try {
      const { data } = await API.post('/weather/favorites', { city: weather.city });
      setFavorites(data.favoriteCities);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save favorite');
    }
  };

  // Remove a city from favorites
  const removeFavorite = async (cityToRemove) => {
    try {
      const { data } = await API.delete(`/weather/favorites/${encodeURIComponent(cityToRemove)}`);
      setFavorites(data.favoriteCities);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not remove favorite');
    }
  };

  // Show Login / Register form if not logged in
  if (!token) {
    return (
      <div className="container">
        <div className="card auth-card">
          <h1>Weather Dashboard</h1>
          <p className="subtitle">{isRegister ? 'Create an account' : 'Sign in to continue'}</p>

          {error && <p className="error">{error}</p>}

          <form onSubmit={handleAuth} className="form">
            {isRegister && (
              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            )}
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button type="submit">{isRegister ? 'Sign Up' : 'Login'}</button>
          </form>

          <p className="toggle-text">
            {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button
              type="button"
              className="link-btn"
              onClick={() => {
                setIsRegister(!isRegister);
                setError('');
              }}
            >
              {isRegister ? 'Login' : 'Sign Up'}
            </button>
          </p>
        </div>
      </div>
    );
  }

  const isSaved = weather && favorites.some((c) => c.toLowerCase() === weather.city.toLowerCase());

  // Show Weather Dashboard if logged in
  return (
    <div className="container">
      <header className="header">
        <div>
          <h1>Weather Dashboard</h1>
          <p className="subtitle">Welcome, {user?.name || 'User'}</p>
        </div>
        <button onClick={handleLogout} className="logout-btn">Logout</button>
      </header>

      <form onSubmit={handleSearchSubmit} className="search-bar">
        <input
          type="text"
          placeholder="Search a city (e.g., Chennai)"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Loading...' : 'Search'}
        </button>
      </form>

      {error && <p className="error">{error}</p>}

      {weather && (
        <div className="card weather-card">
          <div className="weather-top">
            <div>
              <h2>
                {weather.city}, {weather.country}
              </h2>
              <p className="condition">{weather.description}</p>
            </div>
            <img
              src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
              alt={weather.condition}
            />
          </div>

          <div className="temp">{Math.round(weather.temp)}°C</div>

          <div className="details">
            <span>Feels like: {Math.round(weather.feelsLike)}°C</span>
            <span>Humidity: {weather.humidity}%</span>
            <span>Wind: {weather.windSpeed} m/s</span>
          </div>

          <button
            onClick={addFavorite}
            disabled={isSaved}
            className="fav-btn"
          >
            {isSaved ? 'Saved in Favorites' : 'Save to Favorites'}
          </button>
        </div>
      )}

      <div className="card favorites-card">
        <h3>Favorite Cities</h3>
        {favorites.length === 0 ? (
          <p className="subtitle">No favorite cities saved yet.</p>
        ) : (
          <ul className="favorites-list">
            {favorites.map((favCity) => (
              <li key={favCity} className="favorite-item">
                <button
                  type="button"
                  className="city-btn"
                  onClick={() => searchWeather(favCity)}
                >
                  {favCity}
                </button>
                <button
                  type="button"
                  className="remove-btn"
                  onClick={() => removeFavorite(favCity)}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;