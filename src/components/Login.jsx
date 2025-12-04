import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import './Login.css'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()
  const location = useLocation()

  const from = location.state?.from?.pathname || '/dashboard'

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Валидные учетные данные
    const validUsers = [
      { email: 'admin@example.com', password: 'admin123', name: 'Admin' },
      { email: 'user@example.com', password: 'user123', name: 'User' },
      { email: 'test@test.com', password: 'test', name: 'Test User' }
    ]
    
    // Проверка учетных данных
    const user = validUsers.find(
      u => u.email === email && u.password === password
    )
    
    if (user) {
      localStorage.setItem('isAuthenticated', 'true')
      localStorage.setItem('userEmail', user.email)
      localStorage.setItem('userName', user.name)
      navigate(from, { replace: true })
    } else {
      alert('Неверный email или пароль!')
    }
  }

  return (
    <div className="login">
      <div className="login-container">
        <h2>Вход в систему</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email:</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Пароль:</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit">Войти</button>
        </form>
        <button onClick={() => navigate('/')} className="back-button">
          На главную
        </button>
      </div>
    </div>
  )
}

