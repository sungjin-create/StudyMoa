import { useState } from 'react'
import './App.css'
import LoginPage from './features/auth/pages/LoginPage'
import HomePage from './features/reservation/pages/HomePage'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
  })

  const moveToReservation = () => {
    document
      .getElementById('reservation-info')
      ?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleLogin = (event) => {
    event.preventDefault()

    if (!form.name.trim() || !form.email.trim() || !form.password.trim()) {
      setError('이름, 이메일, 비밀번호를 모두 입력해 주세요.')
      return
    }

    setError('')
    setIsLoggedIn(true)
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
  }

  return isLoggedIn ? (
    <HomePage
      userName={form.name}
      onLogout={handleLogout}
      onMoveToReservation={moveToReservation}
    />
  ) : (
    <LoginPage
      form={form}
      error={error}
      onChange={handleChange}
      onSubmit={handleLogin}
    />
  )
}

export default App
