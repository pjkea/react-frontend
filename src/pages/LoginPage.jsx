// ============================================
// DAY 1-2: Login Page Component
// ============================================
// This is where users enter their username and password

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { authAPI } from '../services/api'
import { saveToken, saveUser } from '../utils/auth'
import '../styles/LoginPage.css'

function LoginPage() {
  // ============================================
  // STATE MANAGEMENT
  // ============================================
  // useState creates a "state variable" that React tracks
  // When state changes, the component re-renders

  const [username, setUsername] = useState('') // Stores username input
  const [password, setPassword] = useState('') // Stores password input
  const [error, setError] = useState('') // Stores error messages
  const [loading, setLoading] = useState(false) // Tracks if login is in progress

  // useNavigate lets us redirect to other pages
  const navigate = useNavigate()

  // ============================================
  // EVENT HANDLERS
  // ============================================

  // Called when user types in username field
  const handleUsernameChange = (e) => {
    setUsername(e.target.value)
    setError('') // Clear error when user types
  }

  // Called when user types in password field
  const handlePasswordChange = (e) => {
    setPassword(e.target.value)
    setError('') // Clear error when user types
  }

  // Called when user submits the form
  const handleSubmit = async (e) => {
    e.preventDefault() // Prevent page refresh

    // Validation
    if (!username || !password) {
      setError('Please enter both username and password')
      return
    }

    setLoading(true)
    setError('')

    try {
      // Make API call to login
      const response = await authAPI.login(username, password)

      // Save token and user data
      saveToken(response.token)
      saveUser(response.user)

      // Redirect to dashboard
      navigate('/dashboard')
    } catch (err) {
      // Handle errors
      setError(err.response?.data?.message || 'Login failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  // ============================================
  // RENDER (What shows on screen)
  // ============================================

  return (
    <div className="login-container">
      <div className="login-box">
        <h1>Presentation Processor</h1>
        <h2>Login</h2>

        <form onSubmit={handleSubmit}>
          {/* Username Input */}
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={handleUsernameChange}
              placeholder="Enter your username"
              disabled={loading}
            />
          </div>

          {/* Password Input */}
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={handlePasswordChange}
              placeholder="Enter your password"
              disabled={loading}
            />
          </div>

          {/* Error Message */}
          {error && <div className="error-message">{error}</div>}

          {/* Submit Button */}
          <button type="submit" disabled={loading} className="login-button">
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div className="login-footer">
          <p>Demo credentials: admin / password123</p>
        </div>
      </div>
    </div>
  )
}

export default LoginPage
